// config.js

interface Social {
  id: string;
  icon: string;
  url: string;
  name: string;
}


const config: {
  fullName: string;
  socials: Social[];
  since: number;
  contactEmail: string;
  lastUpdatedTermsAndConditions: string;
} = {
  fullName: 'Kamaal Farah',
  socials: [
    {
      id: '69f7f3ca-72a0-4feb-aa17-27da51e09351',
      icon: 'fa fa-2x fa-github',
      name: 'GitHub',
      url: 'https://github.com/kamaal111/'
    },
    {
      id: '59083d8c-399a-49dd-be52-4e4031a14023',
      icon: 'fa fa-2x fa-linkedin',
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/kamaalfarah/'
    },
    {
      id: '62959d55-66a9-4212-8ded-33e817c88c50',
      icon: 'fa fa-2x fa-apple',
      name: 'App Store',
      url: 'https://apps.apple.com/developer/kamaal-farah/id1502158009/'
    }
  ],
  since: 2020,
  contactEmail: 'app.kamaal@gmail.com',
  lastUpdatedTermsAndConditions: 'February 14th 2022'
};

export default config;
