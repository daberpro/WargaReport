/**
 * @typedef {Object} RegisterField
 *
 * @property {String} fullname
 * @property {String} email
 * @property {String} phone
 * @property {String} nik
 * @property {String} password
 */

export const storageKeys = {
    CREDENTIAL: "credential",
    PROFILE: "profile",
    REPORTS: "reports",
    ID: "user-id",
};

/**
 *
 * @param {String} storageKey
 * @returns {Object|Array}
 */
export function getData(storageKey) {
    try {
        let credential = JSON.parse(localStorage.getItem(storageKey));
        return credential;
    } catch {
        return undefined;
    }
}

/**
 *
 * @param {String} storageKey
 * @param {String} data
 */
export function saveData(storageKey, data) {
    localStorage.setItem(storageKey, data);
}

/**
 *
 * @param {String} storageKey
 */
export function removeData(storageKey) {
    localStorage.removeItem(storageKey);
}

export function getUserCredentialWithId() {
    return {
        token: getData(storageKeys.CREDENTIAL)?.token,
        id: getData(storageKeys.ID)?.id,
    };
}

/**
 *
 * @param {String} password
 */
export function createUserCredential(email) {
    return btoa(email);
}

// /**
//  *
//  * @returns {RegisterField}
//  */
// export function getUserData({allUsers: []}) {
//     if (verifyUserCredential()) {
//         const { id } = getData(storageKeys.ID);
//         return getData(storageKeys.PROFILE)[id];
//     }
//     return {};
// }

/**
 *
 * @param {String} token
 * @returns {Boolean}
 */
export function verifyUserCredential(allUsers) {
    // console.log(allUsers)
    // token was generate using user email
    // const email = atob(userData.token);
    const { id } = getData(storageKeys.ID) || { id: "" };
    const { token } = getData(storageKeys.CREDENTIAL) || { token: "" };

    if (id && token && allUsers) {
        const user = allUsers.find((d) => d.id == id);
        const email = atob(token);
        if (email == user?.email) {
            return user;
        }
        return null;
    }

    return null;
}

/**
 *
 * @param {SubmitEvent} e
 */
export function signinUser({ password, email, allUsers }) {
    const user = allUsers.find((profile) => {
        return profile.password == btoa(password) && profile.email == email;
    });
    if (user) {
        const token = createUserCredential(email);
        saveData(storageKeys.CREDENTIAL, JSON.stringify({ token }));
        saveData(storageKeys.ID, JSON.stringify({ id: user.id }));
        return user;
    } else {
        return null;
    }
}

/**
 *
 * @param {SubmitEvent} e
 */
export function registerUser({
    fullname,
    email,
    phone,
    nik,
    password,
    allUsers,
}) {

    if (
        allUsers === null ||
        (allUsers &&
            !allUsers.find(
                ({ email: usrMail }) =>
                    usrMail?.trim()?.toLowerCase() ===
                    email?.trim()?.toLowerCase(),
            ))
    ) {
        const userId = uuidv4();
        const registerInfo = {
            fullname,
            email,
            phone,
            nik,
            password: btoa(password),
            id: userId,
            role: "user",
        };
        return registerInfo;
    }

    return null;
}

/**
 * insert the number of password length, and return password with 4x length
 * combination of A-Z,a-z,0-9, and char of @%!*?&
 * @param {Number} length
 * @returns {String}
 */
export function randomPasswordGenerator(length) {
    let result = "";
    for (let i = 0; i < length; i++) {
        result += String.fromCharCode(
            "A".charCodeAt(0) + Math.floor(Math.random() * 26),
        );
        result += String.fromCharCode(
            "a".charCodeAt(0) + Math.floor(Math.random() * 26),
        );
        result += String.fromCharCode(
            "0".charCodeAt(0) + Math.floor(Math.random() * 10),
        );
        result += "@%!*?&"[Math.floor(Math.random() * 6)];
    }
    return result;
}

export function uuidv4() {
  return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, c =>
    (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16)
  );
}
