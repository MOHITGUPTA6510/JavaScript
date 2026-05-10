let c =0;
let ci =0;
let cd =0;

function inc(){
    if (c>=10){
        c = 0;
    } else {
        c++;
    }

    if (ci>=10){
        ci=0;
    } else {
        ci++;
    }
    update();
}

function dec(){
    if (c>0){
        c--;
    } else {
        c=0;
    }

    if(cd>=10){
        cd=0;
    } else {
        cd++;
    }
    update();
}

function update(){
    incCount.textContent = ci;
    decCount.textContent = cd;
    count.textContent = c;
}
