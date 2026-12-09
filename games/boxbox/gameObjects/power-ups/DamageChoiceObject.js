class DamageChoiceObject extends GameObject{
    constructor(){
        super("DamageChoice", ["Choice"], "choice")
        let damageChoice = this.addComponent(new Polygon(), {fillStyle:"black", points: Assets.square})
        damageChoice.scale = new Vector2(.5, .25)
    }
}