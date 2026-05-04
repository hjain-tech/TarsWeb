# TarsWeb — Web Management Platform for TARS Framework

**Author: Himanshu Jain**

TarsWeb is a powerful web-based operation and maintenance management platform for the [TARS](https://github.com/tarscloud/tars) microservice framework.

## Features

Through the TarsWeb management platform, users can easily:

- View existing service IP lists
- Change service configuration for individual machines
- Service release and version rollback
- View call monitoring reports
- Machine or service monitoring and reporting
- Single or batch service configuration

## Installation

TarsWeb relies on the TARS framework. Please refer to the [TARS installation guide](https://tarscloud.github.io/TarsDocs/installation/) to get started.

## Functions

### Service Deployment
Supports deployment for multiple languages:
- [C++](https://github.com/TarsCloud/TarsCpp)
- [Java](https://github.com/TarsCloud/TarsJava)
- [Go](https://github.com/TarsCloud/TarsGo)
- [Node.js](https://github.com/tars-node/Tars.js)
- [PHP](https://github.com/TarsPHP/TarsPHP)

### Release Management
Keeps uploaded release packages and release records. Version rollback and viewing are very convenient.

### Service Expansion
Supports multi-IP one-click expansion. Copying original node configuration is supported for easy expansion.

### Template Management
Supports user-defined templates in addition to the default template. Templates can inherit from each other.

### Service Management
View service information and real-time status. Perform operations including restart, stop, offline, etc.

### Service Configuration
Supports distributed configuration. Manage different configurations for development, testing, and production environments.

### Service Monitoring
Monitors service call data with multi-dimensional visual monitoring including:
- Main call / Called
- Interface name, IP
- Traffic, time consumption, exception rate, timeout rate

### Feature Monitoring
Statistics service custom features with attribute name, value, and statistical method.

### Interface Debugging
Supports debugging of TARS service interfaces by uploading TARS protocol files.

## License

MIT License — See [LICENSE](./LICENSE) for details.
