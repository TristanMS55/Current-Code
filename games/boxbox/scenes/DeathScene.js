class DeathScene extends Scene{
    constructor(){
        super("red")
        const deathText = new RectGameObject("Death Text", [], "UI")
        deathText.addComponent(new TextLabel(), {text: "Knocked Out!",
            textAlign: "center",
            textBaseLine: "middle",
            font: "50px Times"
        })

        deathText.transform.anchorMin = new Vector2(.5, .5)
        deathText.transform.anchorMax = new Vector2(.5, .5)

        deathText.transform.offsetLowerRight = new Vector2(1, 1)
        deathText.transform.useLetterBoxing = true
        this.instantiate(deathText)

        const deathSceneControllerGameObject = new GameObject("Death Scene Controller")
        deathSceneControllerGameObject.addComponent(new DeathSceneController())
        this.instantiate(deathSceneControllerGameObject)
    }
}
