class SpeedChoiceObject extends GameObject{
    constructor(){
        super("SpeedChoice", ["Choice"], "choice")
        let batteryChoice = this.addComponent(new Polygon(), {fillStyle:"yellow", points: Assets.battery})
        batteryChoice.scale = new Vector2(.5, .5)
    }
}