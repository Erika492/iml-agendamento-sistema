function protocolGenerate() {
    const dateHourNow = new Date();
    const formattedDateAndHour = dateHourNow.toISOString().replace(/[-T:.Z]/g, "").slice(0, 14);
    const randomNumber = Math.floor(Math.random() * 9000) + 1000;
    const protocol = formattedDateAndHour + randomNumber;
    return protocol;
}
module.exports = protocolGenerate;