var engMark;
var urduMarks;
var mathMarks;
var compMarks;
var islMarks;

engMark = +prompt("enter your eng Mark")
urduMarks = +prompt("enter your urdu Marks")
mathMarks = +prompt("enter your math Marks")
compMarks = +prompt("enter your comp Marks")
islMarks = +prompt("enter your isl Marks")

var totalMarks = engMark+urduMarks+mathMarks+compMarks+islMarks;

var perc = totalMarks/500*100
if (totalMarks <= 500){
    if(perc >= 80 || perc <= 100){
        alert("your grade is A+")
    }else if(perc >= 70 || perc <= 79){
        alert("your grade is A")
    }else if (perc >= 60 || perc <= 69){
        alert("your grade is B")
    }else if (perc >= 50 || perc <= 59){
        alert("your grade is C")
    }else if (perc >= 40 || perc <= 49){
        alert("yourbgrade is D")
    }
    else{ alert("you are fail")}
}
else{
    alert("please Enter your correct Marks")
}









}
