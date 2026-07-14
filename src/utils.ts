export function formatDate(date: Date): string {
    const options: Intl.DateTimeFormatOptions = { year: '2-digit', month:'long', day: 'numeric' }

    return new Date(date).toLocaleDateString(undefined,options);
}

export const capitalize = (data: string): string => {
    return data[0].toUpperCase() + data.slice(1)
} 