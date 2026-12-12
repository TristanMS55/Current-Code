class TriPunchChoiceObject extends GameObject{
    constructor(){
        super("TriPunchChoice", ["Choice"], "choice")
        let triPunchChoice = this.addComponent(new Polygon(), {fillStyle:"black", points: Assets.triangle})
        let triPunchChoiceController = this.addComponent(new TriPunchChoiceController())
    }
}

class TriPunchChoiceController{
    start(){
        
    }
}