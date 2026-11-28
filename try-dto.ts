import { createEventDto } from "./src/event/dto/create-event.dto.js";

const result = createEventDto.safeParse({
    title: "Proov",
    startsAt: "2026-11-01T19:00:00+02:00",
    endsAt: "2026-11-01T18:00:00+02:00",
});
console.log(result.success ? result.data : result.error.issues);
