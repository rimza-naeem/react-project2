import ReactDOM from 'react-dom/client';
function practice(){
    const hours =new Data.getHours()
    let timeOfDay

    if(hours<12){
        timeOfDay='morning'
    } 
    else if(hours>=12 && hours <17 )
    {
        timeOfDay ='afternoon'
    }
    else if(hours < 21){
        timeOfDay='evening'
    }
    else{
        timeOfDay='night'
    }
}