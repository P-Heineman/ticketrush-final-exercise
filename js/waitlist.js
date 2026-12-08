
function joinWaitlist(list, email) {
    const normalizedEmail = email.trim().toLowerCase();

    // בדיקת תקינות כתובת המייל
    const atIndex = normalizedEmail.indexOf("@");

    if (atIndex === -1 || normalizedEmail.indexOf(".", atIndex) === -1) {
        return [...list];
    }

    // מניעת הוספת כתובת שכבר קיימת
    const exists = list.some(
        item => item.trim().toLowerCase() === normalizedEmail
    );

    if (exists) {
        return [...list];
    }

    // החזרת מערך חדש עם כתובת המייל
    return [...list, normalizedEmail];
}

module.exports = { joinWaitlist };
