class EnemyController extends Component{
    // direction = 1
    // speed = 100
    // timeSinceLastPunch = 0
    update(){
        // this.transform.position.y += Time.deltaTime * this.speed * this.direction
        // if (this.transform.position.y > 200){
        //     this.direction = -1
        // }
        // if (this.transform.position.y < -200)
        //     this.direction = 1

        // if (this.timeSinceLastPunch > 50){
        //     instantiate(new EnemyFistGameObject(), this.transform.position.clone())
        //     this.timeSinceLastPunch = 0
        // }
        // else{
        //     this.timeSinceLastPunch += 1
        // }
        if (this.gameObject.getComponent(Health).health <= 0)
            this.gameObject.destroy()
    }
}