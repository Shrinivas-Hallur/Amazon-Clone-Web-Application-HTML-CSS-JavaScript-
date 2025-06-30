function isweekend(date){
    const dayOfWeek=date.format('dddd');
    return dayOfWeek=== 'Saturday' || dayOfWeek==='Sunday';
}

export default isweekend;