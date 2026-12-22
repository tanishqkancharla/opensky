import unittest
from standalone import parse


def response(text, stop):
    return dict(type="message_end", message=dict(
        role="assistant", model="test", stopReason=stop,
        content=[dict(type="text", text=text)],
        usage=dict(input=10, cacheRead=7, cacheWrite=2, output=3, totalTokens=22)))


class PiUsage(unittest.TestCase):
    def test_only_completed_responses_count(self):
        events = [
            response("Checking", "toolUse"),
            dict(type="tool_execution_end", toolName="mcp__opensky__observe",
                 parentToolCallId="outer", durationMs=25, isError=False, result={}),
            dict(type="tool_execution_end", toolName="codemode", toolCallId="outer", isError=False,
                 durationMs=50, result={"content": [{"type": "text", "text": "Submitted Mango"}]}),
            dict(type="message_update", usage={"totalTokens": 99}),
            response("Mango", "stop"),
            dict(type="agent_settled", aborted=False),
        ]
        steps, calls, answer = parse(events, "test")
        self.assertEqual(answer, "Mango")
        self.assertEqual(len(calls), 1)
        self.assertEqual([s["totalTokens"] for s in steps], [22, 44])
        self.assertEqual(steps[-1]["cachedInputTokens"], 14)
        self.assertEqual(steps[-1]["inputTokens"], 38)

    def test_rejects_incomplete_or_rerouted_trials(self):
        with self.assertRaises(RuntimeError):
            parse([response("Mango", "stop")], "test")
        with self.assertRaises(RuntimeError):
            parse([response("Mango", "stop"), dict(type="agent_settled", aborted=False)], "other")
