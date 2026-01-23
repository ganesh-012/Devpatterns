import { NextResponse } from 'next/server';
import prisma from '@repo/db/client'
import bcrypt from 'bcrypt'

export async function POST(request) {
  try {
    // Parse the request body as JSON
    const data = await request.json();

    // Process the data (e.g., save to a database)
    console.log('Received data:', data);

    const hashed = await bcrypt.hash(data.password, 10);
    console.log(hashed)

    const user = await prisma.user.create({
        data : {
            email : data.email,
            name : data.name,
            password : hashed
        }
    })

    if(!user){
        return NextResponse.json({ error: 'Error processing request' }, { status: 500 });
    }

    // Return a response, typically with a status code of 201 (Created)
    return NextResponse.json({ message: 'Data submitted successfully', data }, { status: 201 });

  } catch (error) {
    // Handle errors (e.g., invalid JSON or database error)
    return NextResponse.json({ error: 'Error processing request' }, { status: 500 });
  }
}