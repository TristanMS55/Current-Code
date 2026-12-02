class GameOverLabelGameObject extends GameObject{
    constructor(){
        super("GameOver", [], "UI")
        this.addComponent(new TextLabel(), {text: "Game Over", font: "50px Times"})
        this.addComponent(new UpdateComponent())
    }
}