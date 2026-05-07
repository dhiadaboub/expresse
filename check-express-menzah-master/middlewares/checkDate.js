

const checkDate = (req, res, next) => {
    const date = new Date();
    const day = date.getDay(); // 0 => 6    sunday => saturday
    const hours = date.getHours(); // 0 => 23

    if (day === 0 || day === 6 || hours < 9 || hours >= 17) {
        res.send("Sorry, we are closed. Our working hours are from 9 AM to 5 PM, Monday to Friday.");
    } else {
        next()
    }
}

module.exports = checkDate;