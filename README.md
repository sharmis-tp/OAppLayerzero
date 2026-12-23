# Simple OApp using LayerZero

This project demonstrates a basic implementation of an OApp LayerZero protocol. The setup leverages the Hardhat
environment to develop, test, and deploy the contract.

## Features

- A Solidity token bridge contract utilizing the LayerZero protocol.
- Pre-configured Hardhat environment with TypeScript support.
- Includes LayerZero's `create-lz-oapp` package to facilitate LayerZero operations.

## Getting Started

### Install dependencies

````shell
npm install
````

### Deployment

Build the contract running:

````shell
npm run build
````

Deploy the contract to your desired network using Hardhat:

````shell
npx hardhat ignition deploy ignition/modules/SimpleOApp.ts --network NETWORK_NAME
````

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## License

This project is licensed under the ISC License.

## Disclaimer

This code is provided for educational and demonstration purposes only. It is not audited and should not be used in
production environments without thorough review and security analysis.

## Author

João Barbosa  
Email: [joaoocb@gmail.com](mailto:joaoocb@gmail.com)

## Credits

`package.json` names Joao Barbosa as the original author of this code.
