class OpeningScene extends Scene{
    constructor(){
        super("white")
        const openingText = new RectGameObject("Opening Text", [], "UI")
        openingText.addComponent(new TextLabel(), {text: "Box Box",
            textAlign: "center",
            textBaseLine: "middle",
            font: "50px Times"
        })

        openingText.transform.anchorMin = new Vector2(.5, .5)
        openingText.transform.anchorMax = new Vector2(.5, .5)

        openingText.transform.offsetLowerRight = new Vector2(1, 1)

        openingText.transform.useLetterBoxing = true
        this.instantiate(openingText)

        const openingSceneControllerGameObject = new GameObject("Opening Scene Controller")
        openingSceneControllerGameObject.addComponent(new OpeningSceneController())
        this.instantiate(openingSceneControllerGameObject)





    }
}
