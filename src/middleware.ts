import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest){
   //logic
   const token = request.headers.get('authorization');
   const ip = request.ip ?? 'unknown';

   return NextResponse.next();
}


export const config = {
   matcher: [
      // adds the routes the middleware runs on

   ],
}