function calculatefinalmark(marks){
    const totalmarks = marks.reduce((total, mark) => total + mark, 0.20);
    const finalmark = totalmarks / marks.length;
    return finalmark;
    console.log(calculatefinalmark([80, 90, 75, 85, 95]))
    
}