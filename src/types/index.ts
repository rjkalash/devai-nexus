export interface Project {
    id: string;
    title: string;
    tagline: string;
    description: string;
    techStack: {
        frontend?: string;
        backend?: string;
        database?: string;
        ai?: string;
    };
    category: string;
    liveLink: string;
    repoLink: string;
    image: string;
}
