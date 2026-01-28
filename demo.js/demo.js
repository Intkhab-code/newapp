function myfunc(e, tar) {
    for (let i = 0; i < e.length; i++) {
        if (e[i] === tar) {
            return 1;
        } else {
            return -1;
        }
    }

    let d = [2, 1, 4, 6, 2];
    console.log(myfuc(d, tar)
