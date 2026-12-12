class ChoiceController extends Component{
    start(){

        const locations = [[100, 150], [100, 50], [100, -50], [100, -150]]
        let choices = [1, 2, 3, 4, 5]
        let i = 0
        while (i < 4){
            let choiceNumber = choices[Math.floor(Math.random()*choices.length)]
            choices = choices.filter(i => i !== choiceNumber)
            if (choiceNumber == 1){
                let burnChoice = instantiate(new BurnChoiceObject(), new Vector2(locations[i][0], locations[i][1]))
                burnChoice.transform.scale = new Vector2(1, 2)
                burnChoice.transform.rotation = (3*Math.PI/2)
                i++
            }
            if (choiceNumber == 2){
                let damageChoice = instantiate(new DamageChoiceObject(), new Vector2(locations[i][0], locations[i][1]))
                damageChoice.transform.scale = new Vector2(.5, .25)
                i++
            }
            if (choiceNumber == 3){
                let lightningChoice = instantiate(new LightningChoiceObject(), new Vector2(locations[i][0], locations[i][1]))
                i++
            }
            if (choiceNumber == 4){
                let speedChoice = instantiate(new SpeedChoiceObject(), new Vector2(locations[i][0], locations[i][1]))
                speedChoice.transform.scale = new Vector2(.5, .5)
                i++
            }
            if (choiceNumber == 5){
                let triPunchChoice = instantiate(new TriPunchChoiceObject(), new Vector2(locations[i][0], locations[i][1]))
                triPunchChoice.transform.scale = new Vector2(1, 2)
                triPunchChoice.transform.rotation = (3*Math.PI/2)
                i++
            }
        }
    }
    update(){

    }
}