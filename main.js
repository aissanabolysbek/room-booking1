import { rooms, bookings } from "./data/data.js";

import {
    searchRooms,
    filterByCapacity
} from "./utils/roomUtils.js";

import {
    createBooking
} from "./services/bookingService.js";

console.log("===== АУДИТОРИЯЛАРДЫ ІЗДЕУ =====");

console.log("301 аудиториясы:");
console.log(searchRooms(rooms, "301"));

console.log("Сыйымдылығы 30-дан кем емес:");
console.log(filterByCapacity(rooms, 30));

const tests = [
    {
        id: 2,
        roomId: 1,
        studentName: "Anna",
        date: "2026-12-10",
        startTime: "09:30",
        endTime: "10:30"
    },
    {
        id: 3,
        roomId: 1,
        studentName: "Maria",
        date: "2026-12-10",
        startTime: "11:30",
        endTime: "12:00"
    },
    {
        id: 4,
        roomId: 2,
        studentName: "John",
        date: "2026-12-10",
        startTime: "10:00",
        endTime: "11:30"
    },
    {
        id: 5,
        roomId: 1,
        studentName: "Kate",
        date: "2026-12-10",
        startTime: "11:00",
        endTime: "10:00"
    },
    {
        id: 6,
        roomId: 999,
        studentName: "Tom",
        date: "2026-12-10",
        startTime: "10:00",
        endTime: "11:30"
    }
];

console.log("\n===== БРОНДАУ ТЕСТІЛЕРІ =====");

tests.forEach((test, index) => {
    const result = createBooking(rooms, bookings, test);

    console.log(`\nТест ${index + 1}:`);

    if (result.success) {
        console.log("Сәтті: жаңа брондау жасалды");
        console.log(result.bookings);
    } else {
        console.log("Бас тарту:", result.error);
    }
});