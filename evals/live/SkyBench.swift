import Cocoa
// Isolated, disposable AppKit fixture. The controller grades the committed value.
let args = CommandLine.arguments
let task = args[1], receipt = URL(fileURLWithPath: args[2])
let app = NSApplication.shared
app.setActivationPolicy(.regular)
let win = NSWindow(contentRect: NSRect(x:0,y:0,width:540,height:390),
                   styleMask:[.titled,.closable],backing:.buffered,defer:false)
win.title = "SkyBench"
func add(_ v:NSView,_ x:Int,_ y:Int,_ width:Int) {
  v.frame = NSRect(x:x,y:y,width:width,height:30)
  win.contentView!.addSubview(v)
}
let field = NSTextField()
field.setAccessibilityLabel("Project")
let status = NSButton(title:"Pending", target:nil, action:nil)
status.isEnabled = false
var choice = "", phase = 0
func finish(_ value:String) {
  status.title = "Submitted " + value
  try! value.write(to:receipt,atomically:true,encoding:.utf8)
}
class Controller: NSObject {
  @objc func hit(_ sender:NSButton) {
    switch task {
    case "choice": finish(sender.title)
    case "form": finish(field.stringValue)
    default:
      if phase == 0 {
        choice = sender.title
        phase = 1
        status.title = "Selected " + choice
        for v in win.contentView!.subviews where v is NSButton && v !== status {v.removeFromSuperview()}
        buttons(["Morning","Afternoon","Evening"])
      } else { finish(choice + " " + sender.title) }
    }
  }
}
let controller = Controller()
func buttons(_ names:[String]) {
  for (i,name) in names.enumerated() {
    let button = NSButton(title:name,target:controller,action:#selector(Controller.hit(_:)))
    add(button,20+(i%3)*170,270-(i/3)*42,155)
  }
}
add(NSTextField(labelWithString: task == "form" ? "Project" : "Choose an option"),24,342,420)
if task == "form" {add(field,24,309,420); buttons(["Save"])}
else if task == "choice" { buttons(["Pear","Apple","Mango","Peach","Lemon","Grape","Berry","Kiwi","Plum"])}
else {buttons(["Lisbon","Paris","Madrid"])}
add(status,24,26,490)
win.center()
win.makeKeyAndOrderFront(nil)
app.activate(ignoringOtherApps:true)
app.run()
