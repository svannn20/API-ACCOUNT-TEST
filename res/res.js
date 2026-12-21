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

export {resSucces,resError}