export function searchRooms(rooms, query) {
    const text = String(query).toLowerCase();

    return rooms.filter(room =>
        room.name.toLowerCase().includes(text) ||
        String(room.id).toLowerCase().includes(text)
    );
}

export function filterByCapacity(rooms, minCapacity) {
    return rooms.filter(room => room.capacity >= minCapacity);
}
