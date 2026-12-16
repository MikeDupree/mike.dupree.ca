import axios from 'axios';

const isDevelopment = process.env.NODE_ENV === 'development';

export const getArticle = async (path: string) => {
  if (isDevelopment) {
    const { mockArticles } = await import('./dev/mockArticles');
    return { data: mockArticles[path] ?? '' };
  }
  return axios.get(`https://gitlab.com/api/v4/projects/42222315/repository/files/${encodeURIComponent(path)}/raw?ref=main`, {
    headers: {
      'PRIVATE-TOKEN': process.env.GITLAB_TOKEN,
    }
  }).catch((_err) => {
    return { data: '' };
  });
}

export interface GitlabTreeItem {
  id: string;
  name: string;
  path: string;
  mode: string;
  type: string;
}

export interface ArticleTreeItem extends GitlabTreeItem {
  tags: string;
}

/*
*  {
    id: '87271af2dd89495f69b953d240d2f5ff250d256f',
    name: 'terminal-commands.md',
    type: 'blob',
    path: 'configurations/terminal-commands.md',
    mode: '100644'
  }
  */
export const getArticlesTree = async (): Promise<GitlabTreeItem[]> => {

  if (isDevelopment) {
    const { mockArticles } = await import('./dev/mockArticles');
    return Object.keys(mockArticles).map((path, index) => ({
      id: `mock-${index}`,
      name: path.split('/').pop() ?? path,
      type: 'blob',
      path,
      mode: '000000',
    }));
  }

  const response = (await axios.get(`https://gitlab.com/api/v4/projects/42222315/repository/tree?ref=main&recursive=true`, {
    headers: {
      'PRIVATE-TOKEN': process.env.GITLAB_TOKEN,
    }
  }).catch((_err) => {
    return { data: [] };
  })).data;

  return response;
}

export const getArticles = async (): Promise<ArticleTreeItem[]> => {
  const response = await getArticlesTree();
  return response.filter((a) => a.type === 'blob' && a.name !== 'README.md').map(a => {
    const path = a.path.split('/');
    const tags = path.slice(1, path.length - 1).join('/');
    return {
      ...a,
      name: a.name.split('.')[0],
      tags
    }
  });
}
