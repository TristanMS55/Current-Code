class BurnChoiceObject extends GameObject{
    constructor(){
        super("BurnChoice", ["Choice"], "choice")
        let burnChoice = this.addComponent(new Polygon(), {fillStyle:"red", points: Assets.triangle})
        burnChoice.scale = new Vector2(1, 2)
        burnChoice.transform.rotation = (3*Math.PI/2)
    }
}