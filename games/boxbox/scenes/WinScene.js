class WinScene extends Scene{
    constructor(){
        super("green")
        const winText = new RectGameObject("Win Text", [], "UI")
        winText.addComponent(new TextLabel(), {text: "You Win!",
            textAlign: "center",
            textBaseLine: "middle",
            font: "50px Times"
        })

        winText.transform.anchorMin = new Vector2(.8, .8)
        winText.transform.anchorMax = new Vector2(.8, .8)

        winText.transform.offsetLowerRight = new Vector2(1, 1)
        winText.transform.useLetterBoxing = true
        this.instantiate(winText)

        const comingSoonText = new RectGameObject("Win Text", [], "UI")
        comingSoonText.addComponent(new TextLabel(), {text: "More Coming Soon",
            textAlign: "center",
            textBaseLine: "middle",
            font: "50px Times"
        })

        comingSoonText.transform.anchorMin = new Vector2(.5, .5)
        comingSoonText.transform.anchorMax = new Vector2(.5, .5)

        comingSoonText.transform.offsetLowerRight = new Vector2(1, 1)
        comingSoonText.transform.useLetterBoxing = true
        this.instantiate(comingSoonText)

        const winSceneControllerGameObject = new GameObject("Win Scene Controller")
        winSceneControllerGameObject.addComponent(new WinSceneController())
        this.instantiate(winSceneControllerGameObject)
    }
}