import { Request, Response, NextFunction} from 'express';
import { ZodObject } from 'zod';
import { ParsedQs} from 'qs';
import { ParamsDictionary } from 'express-serve-static-core';



export const validate = (schema: ZodObject) => 
  (req: Request, res: Response, next: NextFunction) => {
    try {
      // parse retorna el objeto con el tipo correcto
      const validatedData = schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });

      if (validatedData.body)   req.body   = validatedData.body;
      if (validatedData.query)  res.locals.query  = validatedData.query as ParsedQs;
      if (validatedData.params) res.locals.params = validatedData.params as ParamsDictionary;
      
      next();
    } catch (error) {
      next(error); 
      }
    
  };
