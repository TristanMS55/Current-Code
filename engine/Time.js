class Time{
    
    static deltaTime = 1/60
    static time = 0
    static timeScale = 1
    static gameEnded = false

    static update(){
        if(Time.gameEnded == false){
            Time.time += Time.deltaTime
        }
        else{
            Time.deltaTime = 0
        }
    }
}