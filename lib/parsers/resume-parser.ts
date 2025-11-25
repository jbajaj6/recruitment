import pdf from 'pdf-parse'

export interface ParsedResume {
    skills: string[]
    experience: Array<{
        title: string
        company: string
        duration: string
        description: string
    }>
    education: Array<{
        degree: string
        institution: string
        year: string
    }>
    summary: string
}

export async function parseResumePDF(buffer: Buffer): Promise<ParsedResume> {
    try {
        const data = await pdf(buffer)
        const text = data.text

        // Basic parsing logic - can be enhanced with AI
        const resume: ParsedResume = {
            skills: extractSkills(text),
            experience: extractExperience(text),
            education: extractEducation(text),
            summary: extractSummary(text),
        }

        return resume
    } catch (error) {
        console.error('Error parsing resume PDF:', error)
        throw new Error('Failed to parse resume')
    }
}

function extractSkills(text: string): string[] {
    const skills: string[] = []

    // Common skill keywords
    const skillKeywords = [
        'Python', 'JavaScript', 'TypeScript', 'Java', 'C\\+\\+', 'React', 'Node.js',
        'SQL', 'Excel', 'Financial Modeling', 'Valuation', 'M&A', 'PowerPoint',
        'Tableau', 'Power BI', 'AWS', 'Azure', 'Docker', 'Kubernetes',
        'Machine Learning', 'Data Analysis', 'Project Management', 'Agile',
        'Leadership', 'Communication', 'Problem Solving'
    ]

    for (const keyword of skillKeywords) {
        const regex = new RegExp(keyword, 'gi')
        if (regex.test(text)) {
            skills.push(keyword)
        }
    }

    // Look for skills section
    const skillsSection = text.match(/skills?:?\s*([^\n]+(?:\n[^\n]+)*?)(?:\n\n|experience|education)/i)
    if (skillsSection) {
        const skillsText = skillsSection[1]
        const extractedSkills = skillsText.split(/[,;•\n]/).map(s => s.trim()).filter(s => s.length > 2)
        skills.push(...extractedSkills)
    }

    return [...new Set(skills)].slice(0, 20) // Remove duplicates, limit to 20
}

function extractExperience(text: string): Array<{ title: string; company: string; duration: string; description: string }> {
    const experiences: Array<{ title: string; company: string; duration: string; description: string }> = []

    // Look for experience section
    const experienceSection = text.match(/experience:?\s*([^\n]+(?:\n[^\n]+)*?)(?:\n\n|education|skills|projects)/i)

    if (experienceSection) {
        const expText = experienceSection[1]
        // Split by common patterns (company/title lines)
        const entries = expText.split(/\n(?=[A-Z])/g)

        for (const entry of entries.slice(0, 5)) { // Limit to 5 experiences
            const lines = entry.split('\n').filter(l => l.trim())
            if (lines.length >= 2) {
                experiences.push({
                    title: lines[0]?.trim() || '',
                    company: lines[1]?.trim() || '',
                    duration: '',
                    description: lines.slice(2).join(' ').trim()
                })
            }
        }
    }

    return experiences
}

function extractEducation(text: string): Array<{ degree: string; institution: string; year: string }> {
    const education: Array<{ degree: string; institution: string; year: string }> = []

    // Look for education section
    const educationSection = text.match(/education:?\s*([^\n]+(?:\n[^\n]+)*?)(?:\n\n|experience|skills|$)/i)

    if (educationSection) {
        const eduText = educationSection[1]
        const lines = eduText.split('\n').filter(l => l.trim())

        // Try to extract degree and institution
        for (let i = 0; i < Math.min(lines.length, 4); i += 2) {
            if (lines[i]) {
                education.push({
                    degree: lines[i].trim(),
                    institution: lines[i + 1]?.trim() || '',
                    year: ''
                })
            }
        }
    }

    return education
}

function extractSummary(text: string): string {
    // Look for summary/objective section
    const summarySection = text.match(/(?:summary|objective|profile):?\s*([^\n]+(?:\n[^\n]+)*?)(?:\n\n|experience|education)/i)

    if (summarySection) {
        return summarySection[1].trim().slice(0, 500)
    }

    // Otherwise return first few lines
    return text.split('\n').slice(0, 3).join(' ').trim().slice(0, 500)
}

export async function parseResumeText(text: string): Promise<ParsedResume> {
    return {
        skills: extractSkills(text),
        experience: extractExperience(text),
        education: extractEducation(text),
        summary: extractSummary(text),
    }
}
