const resSucces = (message, data) => {
    return({
        status: true,
        message,
        data
    });
};

const resError = (message, data) => {
     return({
        status: false,
        message,
        data
    });
};

const apa = resSucces(true, "status diterima", "tes")

console.log(apa);

export {resSucces,resError}