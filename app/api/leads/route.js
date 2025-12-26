import path from 'path'
import fs from 'fs/promises'
import { NextResponse } from 'next/server'

const leadsFilePath = path.join(process.cwd(), 'library', 'leads.json')

async function ensureDirectory() {
    try {
        await fs.mkdir(path.dirname(leadsFilePath), { recursive: true })
    } catch (err) {
        console.error('Directory exists', err)
    }
}

export async function GET() {
    await ensureDirectory()
    try {
        const data = await fs.readFile(leadsFilePath, 'utf-8')
        const leads = JSON.parse(data)
        return NextResponse.json(leads)
    } catch (err) {
        console.error('Error reading leads file', err)
        return NextResponse.json([])
    }
}

export async function POST(request) {
    await ensureDirectory()
    try {
        const leads = await request.json()
        await fs.writeFile(leadsFilePath, JSON.stringify(leads, null, 2), 'utf-8')
        return NextResponse.json({ success: true })
    } catch (err) {
        console.error('Error writing leads file', err)
        return NextResponse.json({ error: 'Failed to save leads' }, { status: 500 })    
    }
}