export interface Updates {
  image: string;
  source: string;
  title: string;
  date: string;
  url: string;
  description: string;
  isActive: boolean;
}

export const apiFetch = async (): Promise<Updates[]> => {
  const response = await fetch("http://localhost:3000/updates");
  const data: Updates[] = await response.json();
  console.log(data);
  return data;
};
