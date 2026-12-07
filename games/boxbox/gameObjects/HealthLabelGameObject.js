class HealthLabelGameObject extends GameObject{
    constructor(){
        super("HealthLabelGameObject", [], "UI")
        this.addComponent(new TextLabel(), {text:"Boss Health: 0", font: "20px Times", textAlign: "center", textBaseline: "middle"})
        this.addComponent(new HealthLabelController())
    }

}