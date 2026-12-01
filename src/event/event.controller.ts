import type { RequestHandler } from "express";
import z from "zod";
import { StatusCode } from "../shared/http/status-codes.js";
import { createEventDto } from "./dto/create-event.dto.js";
import { toEventResponse } from "./dto/event-response.dto.js";
import type { EventService } from "./event.service.js";
import { toPublicEventResponse } from "./dto/public-event-response.dto.js";

export const eventIdParams = z.object({id: z.uuid()});

export class EventController {
    constructor(private readonly service: EventService) {}

    findAll: RequestHandler = async (req, res) => {
        const event = await this.service.findAll(req.user!);
        res.json(event.map(toEventResponse));
    };

    findById: RequestHandler = async (req, res) => {
        const {id} = eventIdParams.parse(req.params);
        const event = await this.service.findOwnedById(id, req.user!);
        res.json(toEventResponse(event));
    };

    create: RequestHandler = async (req, res) => {
        const dto = createEventDto.parse(req.body);
        const event = await this.service.create(dto, req.user!.id);
        res.status(StatusCode.CREATED).json(toEventResponse(event));
    };

    update: RequestHandler = async (req, res) => {
        const {id} = eventIdParams.parse(req.params);
        const dto = createEventDto.parse(req.body);
        const event = await this.service.update(id, dto, req.user!);
    };

    delete: RequestHandler = async (req, res) => {
        const {id} = eventIdParams.parse(req.params);
        await this.service.delete(id, req.user!)
        res.status(StatusCode.NO_CONTENT).end();
    };

    publish: RequestHandler = async (req, res) => {
        const {id} = eventIdParams.parse(req.params);
        const event = await this.service.cancel(id, req.user!);
        res.json(toEventResponse(event));
    };

    cancel: RequestHandler = async (req, res) => {
        const {id} = eventIdParams.parse(req.params);
        const event = await this.service.cancel(id, req.user!);
        res.json(toEventResponse(event));
    };

    findAllPublished: RequestHandler = async (req, res) => {
        const event = await this.service.findAllPublished();
        res.json(event.map(toPublicEventResponse));
    };

    findPublishedById: RequestHandler = async (req, res) => {
        const {id} = eventIdParams.parse(req.params);
        const event = await this.service.findPublishedById(id);
        res.json(toPublicEventResponse(event));
    };
}