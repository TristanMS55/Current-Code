class DamageChoiceObject extends GameObject{
    constructor(){
        super("DamageChoice", ["Choice"], "choice")
        let damageChoice = this.addComponent(new Polygon(), {fillStyle:"black", points: Assets.square})
        let damageChoiceController = this.addComponent(new DamageChoiceController())
    }
}

class DamageChoiceController{
    start(){
        
    }
}