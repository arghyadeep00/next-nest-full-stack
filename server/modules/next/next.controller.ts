import { All, Controller, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import { NextService } from "./next.service";

@Controller()
export class NextController {
  constructor(private readonly nextService: NextService) {}

  @All("*")
  renderNext(@Req() req: Request, @Res() res: Response) {
    if (req.path === "/api" || req.path.startsWith("/api/")) {
      return res.status(404).json({
        success: false,
        statusCode: 404,
        message: "API route not found",
      });
    }

    return this.nextService.handle(req, res);
  }
}
