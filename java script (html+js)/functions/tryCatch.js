function Try(delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let num = Math.floor(Math.random() * 100) + 1;

            console.log(num);

            if (num > 5) {
                reject("Promise is rejected");
            } else {
                resolve("Promise is resolved");
            }
        }, delay);
    });
}

async function getNum() {
    try {
        await Try(1000);
        await Try(1000);
        await Try(1000);
    } catch (err) {
        console.log("Get Error:", err);
    }

    let a = 5;
    console.log("Sum is:", a + 2);
}

getNum();