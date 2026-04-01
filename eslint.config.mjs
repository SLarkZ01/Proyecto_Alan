import nextConfig from 'eslint-config-next'

const config = [
  ...nextConfig,
  {
    rules: {
      'react-hooks/purity': 'off',
    },
  },
]

export default config
