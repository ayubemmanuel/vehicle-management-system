function showSuccess(message) {

    Swal.fire({
        icon: "success",
        title: "Success",
        text: message
    });

}

function showError(message) {

    Swal.fire({
        icon: "error",
        title: "Error",
        text: message
    });

}

function confirmDelete(callback) {

    Swal.fire({
        title: "Delete record?",
        text: "This action cannot be undone.",
        icon: "warning",
        showCancelButton: true
    }).then((result) => {

        if (result.isConfirmed) {

            callback();

        }

    });

}