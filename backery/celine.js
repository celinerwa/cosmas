let resurt=0;
switch(true){
    case(result>=0 && result<=10):
    console.log("F");
    break;
    case(result>= 11 && result<=30):
    console.log("E");
    break;
    case(result>=31 && result<=50):
    console.log("D");
    break;
    case(result>=51 && result<=70):
    console.log("C");
    break;
    case(result>=71 && result<=90):
    console.log("B");
    break;
    case(result>=91 && result<=100):
    console.log("A");
    break;
    default:
 
    console.log("invalid mark");
}