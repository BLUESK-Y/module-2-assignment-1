function gradeCalulator(){
    let mark1=parseInt(prompt("enter your marks for maths:"))
    let mark2=parseInt(prompt("enter your marks for science:"))
    let mark3=parseInt(prompt("enter your marks for history:"))
    let mark4=parseInt(prompt("enter your marks for computer science:"))
    let mark5=parseInt(prompt("enter your marks for english:"))
    let tm=mark1+mark2+mark3+mark4+mark5
    let avg=tm/5
    let grade
    if (avg>=90){
        grade="A+"
    }
    else if(avg>=80 && avg<=89){
        grade="A"
    }
    else if(avg>=70 && avg<=79){
        grade="B"
    }
    else if(avg>=60 && avg<=69){
        grade="C"
    }
    else if(avg>=50 && avg<=59){
        grade="D"
    }
    else{
        grade="F"
    }
    
    alert("Total Marks:"+tm+"\nAverage:"+avg+"\nGrade:"+grade)
}
gradeCalulator()