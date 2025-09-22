const laptop={
    merk: ["Asus","Lenovo","Axioo","Zyrex","HP"],
    memori:[128,256,512,1024],
    ram:[4,8,12,16,24,32],
    penyimpanan:["ssd","hardisk","emmc"],
    speaker:["mono","stereo"],
};

function removeItem(array,value){
    const index = array.indexOf(value);
    if (index !== -1){
        array.splice(index,1);
    }
    return array;
}

function UpdateItem(array,value,assign){
    const index = array.indexOf(value);
    if (index !== -1){
        array[index]= assign;
    }
}

function addItem(array,value){
    array.push(value)
}

function readItem(array){
    console.log(array)
}

function searchItem(array,value){
    const seacrh = array.filter(x=>x === value)
    console.log(seacrh);
}


searchItem(laptop.ram, 4);
searchItem(laptop.merk, "Asus");
// readItem(laptop.speaker);
// UpdateItem(laptop.ram,8,9);
// laptop.merk.unshift("Dell", "Apple");
// removeItem(laptop.merk,"Asus")
// addItem(laptop.memori,2048);

