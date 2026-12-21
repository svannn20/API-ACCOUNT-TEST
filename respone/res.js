const resSucces = (status, message, data) => {
    return({
        status,
        message,
        data
    });
};

const resError = (status, message, data) => {
     return({
        status,
        message,
        data
    });
};

const apa = resSucces(true, "status diterima", "tes")

console.log(apa);
