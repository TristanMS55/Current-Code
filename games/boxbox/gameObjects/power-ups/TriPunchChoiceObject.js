class TriPunchChoiceObject extends GameObject{
    constructor(){
        super("TriPunchChoice", ["Choice"], "choice")
        let triPunchChoice = this.addComponent(new Polygon(), {fillStyle:"red", points: Assets.triangle})
        triPunchChoice.scale = new Vector2(1, 2)
        triPunchChoice.transform.rotation = (3*Math.PI/2)
    }
}