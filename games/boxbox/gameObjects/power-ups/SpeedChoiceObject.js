class SpeedChoiceObject extends GameObject{
    constructor(){
        super("SpeedChoice", ["Choice"], "choice")
        let speedChoice = this.addComponent(new Polygon(), {fillStyle:"yellow", points: Assets.battery})
        let speedChoiceController = this.addComponent(new SpeedChoiceController())
    }
}
class SpeedChoiceController{
    start(){
        
    }
}