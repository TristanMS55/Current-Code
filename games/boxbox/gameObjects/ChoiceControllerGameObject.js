class ChoiceControllerGameObject extends GameObject{
    constructor(){
        super("ChoiceControllerGameObject")
        this.addComponent(new ChoiceController())
    }
}