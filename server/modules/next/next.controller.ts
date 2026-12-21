import { All, Controller, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import { NextService } from "./next.service";
import { apiError } from "../../common/helper/api-response";

@Controller()
export class NextController {
  constructor(private readonly nextService: NextService) {}

  @All("*")
  renderNext(@Req() req: Request, @Res() res: Response) {
    if (req.path === "/api" || req.path.startsWith("/api/")) {
      return res.status(404).json(apiError(404, "API route not found"));
    }

    return this.nextService.handle(req, res);
  }
}
