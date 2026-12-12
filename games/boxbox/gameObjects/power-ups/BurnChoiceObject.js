class BurnChoiceObject extends GameObject{
    constructor(){
        super("BurnChoice", ["Choice"], "choice")
        let burnChoice = this.addComponent(new Polygon(), {fillStyle:"orange", points: Assets.triangle})
        let burnChoiceController = this.addComponent(new BurnChoiceController())
    }
}
class BurnChoiceController{
    start(){
        
    }
}