

# Config

## Backtest

## Class: BacktestVenueConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Represents a venue configuration for one specific backtest engine.

*   **Parameters:**
    *   **name** (_str_) – The name of the venue.
    *   **oms\_type** (_OmsType_ _|_ _str_) – The order management system type for the exchange. If `HEDGING` will generate new position IDs.
    *   **account\_type** (_AccountType_ _|_ _str_) – The account type for the exchange.
    *   **starting\_balances** (_list_ _\[_[_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _|_ _str_ _\]_) – The starting account balances (specify one for a single asset account).
    *   **base\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _|_ _str_ _,_ _optional_) – The account base currency for the exchange. Use `None` for multi-currency accounts.
    *   **default\_leverage** (_float_ _,_ _optional_) – The account default leverage (for margin accounts).
    *   **leverages** (_dict_ \*\[\*_str_ _,_ _float_ _\]_ _,_ _optional_) – The instrument specific leverage configuration (for margin accounts).
    *   **margin\_model** ([_MarginModelConfig_](#nautilus_trader.backtest.config.MarginModelConfig) _,_ _optional_) – The margin calculation model configuration. Default ‘leveraged’.
    *   **modules** (_list_ _\[_[_ImportableActorConfig_](#nautilus_trader.common.config.ImportableActorConfig) _\]_ _,_ _optional_) – The simulation modules for the venue.
    *   **fill\_model** ([_ImportableFillModelConfig_](#nautilus_trader.backtest.config.ImportableFillModelConfig) _,_ _optional_) – The fill model for the venue.
    *   **latency\_model** ([_ImportableLatencyModelConfig_](#nautilus_trader.backtest.config.ImportableLatencyModelConfig) _,_ _optional_) – The latency model for the venue.
    *   **fee\_model** ([_ImportableFeeModelConfig_](#nautilus_trader.backtest.config.ImportableFeeModelConfig) _,_ _optional_) – The fee model for the venue.
    *   **book\_type** (_str_ _,_ _default 'L1\_MBP'_) – The default order book type.
    *   **routing** (_bool_ _,_ _default False_) – If multi-venue routing should be enabled for the execution client.
    *   **reject\_stop\_orders** (_bool_ _,_ _default True_) – If stop orders are rejected on submission if trigger price is in the market.
    *   **support\_gtd\_orders** (_bool_ _,_ _default True_) – If orders with GTD time in force will be supported by the venue.
    *   **support\_contingent\_orders** (_bool_ _,_ _default True_) – If contingent orders will be supported/respected by the venue. If False, then it’s expected the strategy will be managing any contingent orders.
    *   **use\_position\_ids** (_bool_ _,_ _default True_) – If venue position IDs will be generated on order fills.
    *   **use\_random\_ids** (_bool_ _,_ _default False_) – If all venue generated identifiers will be random UUID4’s.
    *   **use\_reduce\_only** (_bool_ _,_ _default True_) – If the reduce\_only execution instruction on orders will be honored.
    *   **bar\_execution** (_bool_ _,_ _default True_) – If bars should be processed by the matching engine(s) (and move the market).
    *   **bar\_adaptive\_high\_low\_ordering** (_bool_ _,_ _default False_) – Determines whether the processing order of bar prices is adaptive based on a heuristic. This setting is only relevant when bar\_execution is True. If False, bar prices are always processed in the fixed order: Open, High, Low, Close. If True, the processing order adapts with the heuristic:
        *   If High is closer to Open than Low then the processing order is Open, High, Low, Close.
        *   If Low is closer to Open than High then the processing order is Open, Low, High, Close.
    *   **trade\_execution** (_bool_ _,_ _default False_) – If trades should be processed by the matching engine(s) (and move the market).
    *   **liquidity\_consumption** (_bool_ _,_ _default False_) – If liquidity consumption should be tracked per price level. When enabled, fills consume available liquidity which resets when fresh data arrives at that level. When disabled, each iteration can fill against the full book liquidity independently.
    *   **allow\_cash\_borrowing** (_bool_ _,_ _default False_) – If borrowing is allowed for cash accounts (negative balances).
    *   **frozen\_account** (_bool_ _,_ _default False_) – If the account for this exchange is frozen (balances will not change).
    *   **price\_protection\_points** (_int_ _,_ _default 0_) – Defines an exchange-calculated price boundary (in points) to prevent marketable orders from executing at excessively aggressive prices.

#### name _: str_

#### oms\_type _: OmsType | str_

#### account\_type _: AccountType | str_

#### starting\_balances _: list\[str\]_

#### base\_currency _: str | None_

#### default\_leverage _: float_

#### leverages _: dict\[str, float\] | None_

#### margin\_model _: [MarginModelConfig](#nautilus_trader.backtest.config.MarginModelConfig) | None_

#### modules _: list\[[ImportableActorConfig](#nautilus_trader.common.config.ImportableActorConfig)\] | None_

#### fill\_model _: [ImportableFillModelConfig](#nautilus_trader.backtest.config.ImportableFillModelConfig) | None_

#### latency\_model _: [ImportableLatencyModelConfig](#nautilus_trader.backtest.config.ImportableLatencyModelConfig) | None_

#### fee\_model _: [ImportableFeeModelConfig](#nautilus_trader.backtest.config.ImportableFeeModelConfig) | None_

#### book\_type _: BookType | str_

#### routing _: bool_

#### reject\_stop\_orders _: bool_

#### support\_gtd\_orders _: bool_

#### support\_contingent\_orders _: bool_

#### use\_position\_ids _: bool_

#### use\_random\_ids _: bool_

#### use\_reduce\_only _: bool_

#### bar\_execution _: bool_

#### bar\_adaptive\_high\_low\_ordering _: bool_

#### trade\_execution _: bool_

#### liquidity\_consumption _: bool_

#### allow\_cash\_borrowing _: bool_

#### frozen\_account _: bool_

#### price\_protection\_points _: int_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: BacktestDataConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Represents the data configuration for one specific backtest run.

*   **Parameters:**
    *   **catalog\_path** (_str_) – The path to the data catalog.
    *   **data\_cls** (_str_) – The data type for the configuration.
    *   **catalog\_fs\_protocol** (_str_ _,_ _optional_) – The fsspec filesystem protocol for the catalog.
    *   **catalog\_fs\_storage\_options** (_dict_ _,_ _optional_) – The fsspec storage options.
    *   **catalog\_fs\_rust\_storage\_options** (_dict_ _,_ _optional_) – The fsspec storage options for the Rust backend.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _|_ _str_ _,_ _optional_) – The instrument ID for the data configuration.
    *   **start\_time** (_str_ _or_ _int_ _,_ _optional_) – The start time for the data configuration. Can be an ISO 8601 format datetime string, or UNIX nanoseconds integer.
    *   **end\_time** (_str_ _or_ _int_ _,_ _optional_) – The end time for the data configuration. Can be an ISO 8601 format datetime string, or UNIX nanoseconds integer.
    *   **filter\_expr** (_str_ _,_ _optional_) – The additional filter expressions for a data catalog query that uses pyarrow.
    *   **client\_id** (_str_ _,_ _optional_) – The client ID for the data configuration.
    *   **metadata** (_dict_ _or_ _callable_ _,_ _optional_) – The metadata for the data catalog query.
    *   **bar\_spec** ([_BarSpecification_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarSpecification) _|_ _str_ _,_ _optional_) – The bar specification for the data catalog query.
    *   **instrument\_ids** (_list_ _\[_[_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _|_ _str_ _\]_ _,_ _optional_) – The instrument IDs for the data catalog query. Can be used if instrument\_id is not specified. If bar\_spec is specified an equivalent list of bar\_types will be constructed.
    *   **bar\_types** (_list_ _\[_[_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType) _|_ _str_ _\]_ _,_ _optional_) – The bar types for the data catalog query. Can be used if instrument\_id is not specified.

#### catalog\_path _: str_

#### data\_cls _: str_

#### catalog\_fs\_protocol _: str | None_

#### catalog\_fs\_storage\_options _: dict | None_

#### catalog\_fs\_rust\_storage\_options _: dict | None_

#### instrument\_id _: [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) | None_

#### start\_time _: str | int | None_

#### end\_time _: str | int | None_

#### filter\_expr _: str | None_

#### client\_id _: str | None_

#### metadata _: dict | Any | None_

#### bar\_spec _: str | None_

#### instrument\_ids _: list\[str\] | None_

#### bar\_types _: list\[str\] | None_

### _property_ data\_type _: type_

Return a type for the specified data\_cls for the configuration.

*   **Return type:** type

### _property_ query _: dict\[str, Any\]_

Return a catalog query object for the configuration.

*   **Return type:** dict\[str, Any\]

### _property_ start\_time\_nanos _: int_

Return the data configuration start time in UNIX nanoseconds.

Will be zero if no start\_time was specified.

*   **Return type:** int

### _property_ end\_time\_nanos _: int_

Return the data configuration end time in UNIX nanoseconds.

Will be sys.maxsize if no end\_time was specified.

*   **Return type:** int

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: BacktestEngineConfig

Bases: [`NautilusKernelConfig`](#nautilus_trader.system.config.NautilusKernelConfig)

Configuration for `BacktestEngine` instances.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the node (must be a name and ID tag separated by a hyphen).
    *   **log\_level** (_str_ _,_ _default "INFO"_) – The stdout log level for the node.
    *   **loop\_debug** (_bool_ _,_ _default False_) – If the asyncio event loop should be in debug mode.
    *   **cache** ([_CacheConfig_](#nautilus_trader.cache.config.CacheConfig) _,_ _optional_) – The cache configuration.
    *   **data\_engine** ([_DataEngineConfig_](#nautilus_trader.data.config.DataEngineConfig) _,_ _optional_) – The live data engine configuration.
    *   **risk\_engine** ([_RiskEngineConfig_](#nautilus_trader.risk.config.RiskEngineConfig) _,_ _optional_) – The live risk engine configuration.
    *   **exec\_engine** ([_ExecEngineConfig_](#nautilus_trader.execution.config.ExecEngineConfig) _,_ _optional_) – The live execution engine configuration.
    *   **streaming** ([_StreamingConfig_](#nautilus_trader.persistence.config.StreamingConfig) _,_ _optional_) – The configuration for streaming to feather files.
    *   **strategies** (_list_ _\[_[_ImportableStrategyConfig_](#nautilus_trader.trading.config.ImportableStrategyConfig) _\]_) – The strategy configurations for the kernel.
    *   **actors** (_list_ _\[_[_ImportableActorConfig_](#nautilus_trader.common.config.ImportableActorConfig) _\]_) – The actor configurations for the kernel.
    *   **exec\_algorithms** (_list_ _\[_[_ImportableExecAlgorithmConfig_](#nautilus_trader.execution.config.ImportableExecAlgorithmConfig) _\]_) – The execution algorithm configurations for the kernel.
    *   **controller** ([_ImportableControllerConfig_](#nautilus_trader.trading.config.ImportableControllerConfig) _,_ _optional_) – The trader controller for the kernel.
    *   **load\_state** (_bool_ _,_ _default True_) – If trading strategy state should be loaded from the database on start.
    *   **save\_state** (_bool_ _,_ _default True_) – If trading strategy state should be saved to the database on stop.
    *   **bypass\_logging** (_bool_ _,_ _default False_) – If logging should be bypassed.
    *   **run\_analysis** (_bool_ _,_ _default True_) – If post backtest performance analysis should be run.

#### environment _: [Environment](/docs/latest/api_reference/common#nautilus_trader.common.Environment)_

#### trader\_id _: [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)_

#### cache _: [CacheConfig](#nautilus_trader.cache.config.CacheConfig) | None_

#### data\_engine _: [DataEngineConfig](#nautilus_trader.data.config.DataEngineConfig) | None_

#### risk\_engine _: [RiskEngineConfig](#nautilus_trader.risk.config.RiskEngineConfig) | None_

#### exec\_engine _: [ExecEngineConfig](#nautilus_trader.execution.config.ExecEngineConfig) | None_

#### run\_analysis _: bool_

#### actors _: list\[[ImportableActorConfig](#nautilus_trader.common.config.ImportableActorConfig)\]_

#### catalogs _: list\[[DataCatalogConfig](#nautilus_trader.persistence.config.DataCatalogConfig)\]_

#### controller _: [ImportableControllerConfig](#nautilus_trader.trading.config.ImportableControllerConfig) | None_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

#### emulator _: [OrderEmulatorConfig](#nautilus_trader.common.config.OrderEmulatorConfig) | None_

#### exec\_algorithms _: list\[[ImportableExecAlgorithmConfig](#nautilus_trader.execution.config.ImportableExecAlgorithmConfig)\]_

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### instance\_id _: [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) | None_

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

#### load\_state _: bool_

#### logging _: [LoggingConfig](#nautilus_trader.common.config.LoggingConfig) | None_

#### loop\_debug _: bool_

#### message\_bus _: [MessageBusConfig](#nautilus_trader.common.config.MessageBusConfig) | None_

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### portfolio _: PortfolioConfig | None_

#### save\_state _: bool_

#### strategies _: list\[[ImportableStrategyConfig](#nautilus_trader.trading.config.ImportableStrategyConfig)\]_

#### streaming _: [StreamingConfig](#nautilus_trader.persistence.config.StreamingConfig) | None_

#### timeout\_connection _: PositiveFloat_

#### timeout\_disconnection _: PositiveFloat_

#### timeout\_portfolio _: PositiveFloat_

#### timeout\_post\_stop _: PositiveFloat_

#### timeout\_reconciliation _: PositiveFloat_

#### timeout\_shutdown _: PositiveFloat_

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: BacktestRunConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Represents the configuration for one specific backtest run.

This includes a backtest engine with its actors and strategies, with the external inputs of venues and data.

*   **Parameters:**
    *   **venues** (_list_ _\[_[_BacktestVenueConfig_](#nautilus_trader.backtest.config.BacktestVenueConfig) _\]_) – The venue configurations for the backtest run.
    *   **data** (_list_ _\[_[_BacktestDataConfig_](#nautilus_trader.backtest.config.BacktestDataConfig) _\]_) – The data configurations for the backtest run.
    *   **engine** ([_BacktestEngineConfig_](#nautilus_trader.backtest.config.BacktestEngineConfig)) – The backtest engine configuration (the core system kernel).
    *   **chunk\_size** (_int_ _,_ _optional_) – The number of data points to process in each chunk during streaming mode. If None, the backtest will run without streaming, loading all data at once.
    *   **raise\_exception** (_bool_ _,_ _default False_) – If exceptions during an engine build or run should be raised to interrupt the nodes process.
    *   **dispose\_on\_completion** (_bool_ _,_ _default True_) – If the backtest engine should be disposed on completion of the run. If True, then will drop data and all state. If False, then will _only_ drop data.
    *   **start** (_datetime_ _or_ _str_ _or_ _int_ _,_ _optional_) – The start datetime (UTC) for the backtest run. If `None` engine runs from the start of the data.
    *   **end** (_datetime_ _or_ _str_ _or_ _int_ _,_ _optional_) – The end datetime (UTC) for the backtest run. If `None` engine runs to the end of the data.
    *   **data\_clients** (_dict_ \*\[\*_str_ _,_ _type_ _\[_[_LiveDataClientConfig_](#nautilus_trader.live.config.LiveDataClientConfig) _\]_ _\]_ _,_ _optional_) – The data clients configuration for the backtest run.

#### venues _: list\[[BacktestVenueConfig](#nautilus_trader.backtest.config.BacktestVenueConfig)\]_

#### data _: list\[[BacktestDataConfig](#nautilus_trader.backtest.config.BacktestDataConfig)\]_

#### engine _: [BacktestEngineConfig](#nautilus_trader.backtest.config.BacktestEngineConfig) | None_

#### chunk\_size _: int | None_

#### raise\_exception _: bool_

#### dispose\_on\_completion _: bool_

#### start _: str | int | None_

#### end _: str | int | None_

#### data\_clients _: dict\[str, type\[[LiveDataClientConfig](#nautilus_trader.live.config.LiveDataClientConfig)\]\] | None_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: SimulationModuleConfig

Bases: [`ActorConfig`](#nautilus_trader.common.config.ActorConfig)

Configuration for `SimulationModule` instances.

#### component\_id _: [ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId) | None_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

#### log\_commands _: bool_

#### log\_events _: bool_

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: FillModelConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for `FillModel` instances.

*   **Parameters:**
    *   **prob\_fill\_on\_limit** (_float_ _,_ _default 1.0_) – The probability of limit order filling if the market rests on its price.
    *   **prob\_slippage** (_float_ _,_ _default 0.0_) – The probability of order fill prices slipping by one tick.
    *   **random\_seed** (_int_ _,_ _optional_) – The random seed (if None then no random seed).

#### prob\_fill\_on\_limit _: float_

#### prob\_slippage _: float_

#### random\_seed _: int | None_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: ImportableFillModelConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for a fill model instance.

*   **Parameters:**
    *   **fill\_model\_path** (_str_) – The fully qualified name of the fill model class.
    *   **config\_path** (_str_) – The fully qualified name of the config class.
    *   **config** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_) – The fill model configuration.

#### fill\_model\_path _: str_

#### config\_path _: str_

#### config _: dict\[str, Any\]_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: FillModelFactory

Bases: `object`

Provides fill model creation from importable configurations.

### _static_ create(config: [ImportableFillModelConfig](#nautilus_trader.backtest.config.ImportableFillModelConfig))

Create a fill model from the given configuration.

*   **Parameters:** **config** ([_ImportableFillModelConfig_](#nautilus_trader.backtest.config.ImportableFillModelConfig)) – The configuration for the building step.
*   **Return type:** [FillModel](/docs/latest/api_reference/backtest#nautilus_trader.backtest.models.FillModel)
*   **Raises:** **TypeError** – If config is not of type ImportableFillModelConfig.

## Class: LatencyModelConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for `LatencyModel` instances.

*   **Parameters:**
    *   **base\_latency\_nanos** (_int_ _,_ _default 1\_000\_000\_000_) – The base latency (nanoseconds) for the model.
    *   **insert\_latency\_nanos** (_int_ _,_ _default 0_) – The order insert latency (nanoseconds) for the model.
    *   **update\_latency\_nanos** (_int_ _,_ _default 0_) – The order update latency (nanoseconds) for the model.
    *   **cancel\_latency\_nanos** (_int_ _,_ _default 0_) – The order cancel latency (nanoseconds) for the model.

#### base\_latency\_nanos _: Annotated\[int, msgspec.Meta(ge=0)\]_

#### insert\_latency\_nanos _: Annotated\[int, msgspec.Meta(ge=0)\]_

#### update\_latency\_nanos _: Annotated\[int, msgspec.Meta(ge=0)\]_

#### cancel\_latency\_nanos _: Annotated\[int, msgspec.Meta(ge=0)\]_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: ImportableLatencyModelConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for a latency model instance.

*   **Parameters:**
    *   **latency\_model\_path** (_str_) – The fully qualified name of the latency model class.
    *   **config\_path** (_str_) – The fully qualified name of the config class.
    *   **config** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_) – The latency model configuration.

#### latency\_model\_path _: str_

#### config\_path _: str_

#### config _: dict\[str, Any\]_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: LatencyModelFactory

Bases: `object`

Provides latency model creation from importable configurations.

### _static_ create(config: [ImportableLatencyModelConfig](#nautilus_trader.backtest.config.ImportableLatencyModelConfig))

Create a latency model from the given configuration.

*   **Parameters:** **config** ([_ImportableLatencyModelConfig_](#nautilus_trader.backtest.config.ImportableLatencyModelConfig)) – The configuration for the building step.
*   **Return type:** [LatencyModel](/docs/latest/api_reference/backtest#nautilus_trader.backtest.models.LatencyModel)
*   **Raises:** **TypeError** – If config is not of type ImportableLatencyModelConfig.

## Class: FeeModelConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Base configuration for `FeeModel` instances.

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: MakerTakerFeeModelConfig

Bases: [`FeeModelConfig`](#nautilus_trader.backtest.config.FeeModelConfig)

Configuration for `MakerTakerFeeModel` instances.

This fee model uses the maker/taker fees defined on the instrument.

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: FixedFeeModelConfig

Bases: [`FeeModelConfig`](#nautilus_trader.backtest.config.FeeModelConfig)

Configuration for `FixedFeeModel` instances.

*   **Parameters:**
    *   **commission** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _|_ _str_) – The fixed commission amount for trades.
    *   **charge\_commission\_once** (_bool_ _,_ _default True_) – Whether to charge the commission once per order or per fill.

#### commission _: str_

#### charge\_commission\_once _: bool_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: PerContractFeeModelConfig

Bases: [`FeeModelConfig`](#nautilus_trader.backtest.config.FeeModelConfig)

Configuration for `PerContractFeeModel` instances.

*   **Parameters:** **commission** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _|_ _str_) – The commission amount per contract.

#### commission _: str_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: ImportableFeeModelConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for a fee model instance.

*   **Parameters:**
    *   **fee\_model\_path** (_str_) – The fully qualified name of the fee model class.
    *   **config\_path** (_str_) – The fully qualified name of the config class.
    *   **config** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_) – The fee model configuration.

#### fee\_model\_path _: str_

#### config\_path _: str_

#### config _: dict\[str, Any\]_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: FeeModelFactory

Bases: `object`

Provides fee model creation from importable configurations.

### _static_ create(config: [ImportableFeeModelConfig](#nautilus_trader.backtest.config.ImportableFeeModelConfig))

Create a fee model from the given configuration.

*   **Parameters:** **config** ([_ImportableFeeModelConfig_](#nautilus_trader.backtest.config.ImportableFeeModelConfig)) – The configuration for the building step.
*   **Return type:** [FeeModel](/docs/latest/api_reference/backtest#nautilus_trader.backtest.models.FeeModel)
*   **Raises:** **TypeError** – If config is not of type ImportableFeeModelConfig.

## Class: FXRolloverInterestConfig

Bases: [`SimulationModuleConfig`](#nautilus_trader.backtest.config.SimulationModuleConfig)

Provides an FX rollover interest simulation module.

*   **Parameters:** **rate\_data** (_pd.DataFrame_) – The interest rate data for the internal rollover interest calculator.

#### rate\_data _: pd.DataFrame_

#### component\_id _: [ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId) | None_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

#### log\_commands _: bool_

#### log\_events _: bool_

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: MarginModelConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for margin calculation models.

*   **Parameters:**
    *   **model\_type** (_str_ _,_ _default 'leveraged'_) – The type of margin model to use. Options:
        *   “standard”: Fixed percentages without leverage division (traditional brokers)
        *   “leveraged”: Margin requirements reduced by leverage (current Nautilus behavior)
        *   Custom class path for custom models
    *   **config** (_dict_ _,_ _optional_) – Additional configuration parameters for custom models.

#### model\_type _: str_

#### config _: dict_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: MarginModelFactory

Bases: `object`

Provides margin model creation from configurations.

### _static_ create(config: [MarginModelConfig](#nautilus_trader.backtest.config.MarginModelConfig))

Create a margin model from the given configuration.

*   **Parameters:** **config** ([_MarginModelConfig_](#nautilus_trader.backtest.config.MarginModelConfig)) – The configuration for the margin model.
*   **Returns:** The created margin model instance.
*   **Return type:** [MarginModel](/docs/latest/api_reference/backtest#nautilus_trader.backtest.models.MarginModel)
*   **Raises:** **ValueError** – If the model type is unknown or invalid.

## Cache

## Class: CacheConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for `Cache` instances.

*   **Parameters:**
    *   **database** ([_DatabaseConfig_](#nautilus_trader.common.config.DatabaseConfig) _,_ _optional_) – The configuration for the cache backing database.
    *   **encoding** (_str_ _,_ _{'msgpack'_ _,_ _'json'}_ _,_ _default 'msgpack'_) – The encoding for database operations, controls the type of serializer used.
    *   **timestamps\_as\_iso8601** (_bool_ _,_ _default False_) – If timestamps should be persisted as ISO 8601 strings. If False then will persist as UNIX nanoseconds.
    *   **persist\_account\_events** (_bool_ _,_ _default True_) – If account state events are written to the backing database. Set to False in place of purging account state events.
    *   **buffer\_interval\_ms** (_PositiveInt_ _,_ _optional_) – The buffer interval (milliseconds) between pipelined/batched transactions. The recommended range if using buffered pipelining is \[10, 1000\] milliseconds, with a good compromise being 100 milliseconds.
    *   **use\_trader\_prefix** (_bool_ _,_ _default True_) – If a ‘trader-’ prefix is used for keys.
    *   **use\_instance\_id** (_bool_ _,_ _default False_) – If the traders instance ID is used for keys.
    *   **flush\_on\_start** (_bool_ _,_ _default False_) – If database should be flushed on start.
    *   **drop\_instruments\_on\_reset** (_bool_ _,_ _default True_) – If instruments data should be dropped from the caches memory on reset.
    *   **tick\_capacity** (_PositiveInt_ _,_ _default 10\_000_) – The maximum length for internal tick dequeues.
    *   **bar\_capacity** (_PositiveInt_ _,_ _default 10\_000_) – The maximum length for internal bar dequeues.

#### database _: [DatabaseConfig](#nautilus_trader.common.config.DatabaseConfig) | None_

#### encoding _: str_

#### timestamps\_as\_iso8601 _: bool_

#### persist\_account\_events _: bool_

#### buffer\_interval\_ms _: Annotated\[int, msgspec.Meta(gt=0)\] | None_

#### use\_trader\_prefix _: bool_

#### use\_instance\_id _: bool_

#### flush\_on\_start _: bool_

#### drop\_instruments\_on\_reset _: bool_

#### tick\_capacity _: Annotated\[int, msgspec.Meta(gt=0)\]_

#### bar\_capacity _: Annotated\[int, msgspec.Meta(gt=0)\]_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Common

### _exception_ InvalidConfiguration

Bases: `RuntimeError`

Raised when there is a violation of a configuration condition, making it invalid.

#### add\_note(object,)

Exception.add\_note(note) – add a note to the exception

#### args

#### with\_traceback(object,)

Exception.with\_traceback(tb) – set self._\_traceback_\_ to tb and return self.

### resolve\_path(path: str) → type

### resolve\_config\_path(path: str) → type\[[NautilusConfig](#nautilus_trader.common.config.NautilusConfig)\]

### nautilus\_schema\_hook(type\_: type\[Any\]) → dict\[str, Any\]

### msgspec\_encoding\_hook(obj: Any) → Any

### msgspec\_decoding\_hook(obj\_type: type, obj: Any) → Any

### register\_config\_encoding(type\_: type, encoder: Callable) → None

### register\_config\_decoding(type\_: type, decoder: Callable) → None

### tokenize\_config(obj: [NautilusConfig](#nautilus_trader.common.config.NautilusConfig)) → str

## Class: NautilusConfig

Bases: `Struct`

The base class for all Nautilus configuration objects.

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: DatabaseConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for database connections.

*   **Parameters:**
    *   **type** (_str_ _,_ _{'redis'}_ _,_ _default 'redis'_) – The database type.
    *   **host** (_str_ _,_ _optional_) – The database host address. If None then should use the typical default.
    *   **port** (_int_ _,_ _optional_) – The database port. If None then should use the typical default.
    *   **username** (_str_ _,_ _optional_) – The account username for the database connection.
    *   **password** (_str_ _,_ _optional_) – The account password for the database connection. If a value is provided then it will be redacted in the string repr for this object.
    *   **ssl** (_bool_ _,_ _default False_) – If socket should use an SSL (TLS encryption) enabled connection.
    *   **timeout** (_int_ _,_ _default 20_) – The timeout (seconds) to wait for a new connection.

#### type _: str_

#### host _: str | None_

#### port _: int | None_

#### username _: str | None_

#### password _: str | None_

#### ssl _: bool_

#### timeout _: int | None_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: MessageBusConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for `MessageBus` instances.

*   **Parameters:**
    *   **database** ([_DatabaseConfig_](#nautilus_trader.common.config.DatabaseConfig) _,_ _optional_) – The configuration for the message bus backing database.
    *   **encoding** (_str_ _,_ _{'msgpack'_ _,_ _'json'}_ _,_ _default 'msgpack'_) – The encoding for database operations, controls the type of serializer used.
    *   **timestamps\_as\_iso8601** – If timestamps should be persisted as ISO 8601 strings. If False then will persist as UNIX nanoseconds.
    *   **False** (_default_) – If timestamps should be persisted as ISO 8601 strings. If False then will persist as UNIX nanoseconds.
    *   **buffer\_interval\_ms** (_PositiveInt_ _,_ _optional_) – The buffer interval (milliseconds) between pipelined/batched transactions. The recommended range if using buffered pipelining is \[10, 1000\] milliseconds, with a good compromise being 100 milliseconds.
    *   **autotrim\_mins** (_int_ _,_ _optional_) – The lookback window in minutes for automatic stream trimming. The actual window may extend up to one minute beyond the specified value since streams are trimmed at most once every minute. Note that this feature requires Redis version 6.2 or higher; otherwise it will result in a command syntax error.
    *   **use\_trader\_prefix** (_bool_ _,_ _default True_) – If a ‘trader-’ prefix is used for stream names.
    *   **use\_trader\_id** (_bool_ _,_ _default True_) – If the traders ID is used for stream names.
    *   **use\_instance\_id** (_bool_ _,_ _default False_) – If the traders instance ID is used for stream names.
    *   **streams\_prefix** (_str_ _,_ _default 'stream'_) – The prefix for externally published stream names (must have a database config). If use\_trader\_id and use\_instance\_id are _both_ false, then it becomes possible for many traders to be configured to write to the same streams.
    *   **stream\_per\_topic** (_bool_ _,_ _default True_) – If True, messages will be written to separate streams per topic. If False, all messages will be written to the same stream.
    *   **external\_streams** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The external stream keys the node will listen to for publishing deserialized message payloads on the internal message bus.
    *   **types\_filter** (_list_ \*\[\*_type_ _\]_ _,_ _optional_) – A list of serializable types **not** to publish externally.
    *   **heartbeat\_interval\_secs** (_PositiveInt_ _,_ _optional_) – The heartbeat interval (seconds) to use for trading node health.

#### database _: [DatabaseConfig](#nautilus_trader.common.config.DatabaseConfig) | None_

#### encoding _: str_

#### timestamps\_as\_iso8601 _: bool_

#### buffer\_interval\_ms _: Annotated\[int, msgspec.Meta(gt=0)\] | None_

#### autotrim\_mins _: int | None_

#### use\_trader\_prefix _: bool_

#### use\_trader\_id _: bool_

#### use\_instance\_id _: bool_

#### streams\_prefix _: str_

#### stream\_per\_topic _: bool_

#### external\_streams _: list\[str\] | None_

#### types\_filter _: list\[type\] | None_

#### heartbeat\_interval\_secs _: Annotated\[int, msgspec.Meta(gt=0)\] | None_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: InstrumentProviderConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for `InstrumentProvider` instances.

*   **Parameters:**
    *   **load\_all** (_bool_ _,_ _default False_) – If all venue instruments should be loaded on start.
    *   **load\_ids** (_frozenset_ _\[_[_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _\]_ _,_ _optional_) – The list of instrument IDs to be loaded on start (if load\_all is False).
    *   **filters** (_frozendict_ _or_ _dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The venue specific instrument loading filters to apply.
    *   **filter\_callable** (_str_ _,_ _optional_) – A fully qualified path to a callable that takes a single argument, instrument and returns a bool, indicating whether the instrument should be loaded
    *   **log\_warnings** (_bool_ _,_ _default True_) – If parser warnings should be logged.
    *   **use\_gamma\_markets** (_bool_ _,_ _default False_) – Determines which API to use for loading market data:
        *   True: Gamma Markets API (experimental) - faster with server-side filtering, but provides less detailed data
        *   False: CLOB API (stable, default) - complete data, but slower due to sequential fetching

#### load\_all _: bool_

#### load\_ids _: frozenset\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\] | None_

#### filters _: dict\[str, Any\] | None_

#### filter\_callable _: str | None_

#### log\_warnings _: bool_

#### use\_gamma\_markets _: bool_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: OrderEmulatorConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for `OrderEmulator` instances.

*   **Parameters:** **debug** (_bool_ _,_ _default False_) – If debug mode is active (will provide extra debug logging).

#### debug _: bool_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: ActorConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

The base model for all actor configurations.

*   **Parameters:**
    *   **component\_id** ([_ComponentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId) _,_ _optional_) – The component ID. If `None` then the identifier will be taken from type(self)._\_name_\_.
    *   **log\_events** (_bool_ _,_ _default True_) – If events should be logged by the actor. If False, then only warning events and above are logged.
    *   **log\_commands** (_bool_ _,_ _default True_) – If commands should be logged by the actor.

#### component\_id _: [ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId) | None_

#### log\_events _: bool_

#### log\_commands _: bool_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: ImportableActorConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for an actor instance.

*   **Parameters:**
    *   **actor\_path** (_str_) – The fully qualified name of the Actor class.
    *   **config\_path** (_str_) – The fully qualified name of the Actor Config class.
    *   **config** (_dict_) – The actor configuration.

#### actor\_path _: str_

#### config\_path _: str_

#### config _: dict_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: ActorFactory

Bases: `object`

Provides actor creation from importable configurations.

### _static_ create(config: [ImportableActorConfig](#nautilus_trader.common.config.ImportableActorConfig))

Create an actor from the given configuration.

*   **Parameters:** **config** ([_ImportableActorConfig_](#nautilus_trader.common.config.ImportableActorConfig)) – The configuration for the building step.
*   **Return type:** [Actor](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)
*   **Raises:** **TypeError** – If config is not of type ImportableActorConfig.

## Class: LoggingConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for standard output and file logging for a `NautilusKernel` instance.

*   **Parameters:**
    *   **log\_level** (_str_ _,_ _default "INFO"_) – The minimum log level to write to stdout. Will always write ERROR level logs to stderr (unless bypass\_logging is True).
    *   **log\_level\_file** (_str_ _,_ _optional_) – The minimum log level to write to a log file. If `None` then no file logging will occur.
    *   **log\_directory** (_str_ _,_ _optional_) – The path to the log file directory. If `None` then will write to the current working directory.
    *   **log\_file\_name** (_str_ _,_ _optional_) – The custom log file name (will use a ‘.log’ suffix for plain text or ‘.json’ for JSON). This will override automatic naming, and no daily file rotation will occur.
    *   **log\_file\_format** (_str { 'JSON' }_ _,_ _optional_) – The log file format. If `None` (default) then will log in plain text.
    *   **log\_file\_max\_size** (_PositiveInt_ _,_ _optional_) – The maximum size of log files in bytes before rotation occurs.
    *   **log\_file\_max\_backup\_count** (_NonNegativeInt_ _,_ _default 5_) – The maximum number of backup log files to keep when rotating.
    *   **log\_colors** (_bool_ _,_ _default True_) – If ANSI codes should be used to produce colored log lines.
    *   **log\_component\_levels** (_dict_ \*\[\*_str_ _,_ _str_ _\]_) – The additional per component log level filters, where keys are component IDs (e.g. actor/strategy IDs) and values are log level strings (case-insensitive).
    *   **log\_components\_only** (_bool_ _,_ _default False_) – If only components with explicit component-level filters should be logged. When enabled, only log messages from components that have been explicitly configured in log\_component\_levels will be output.
    *   **bypass\_logging** (_bool_ _,_ _default False_) – If all logging should be bypassed.
    *   **print\_config** (_bool_ _,_ _default False_) – If the core logging configuration should be printed to stdout at initialization.
    *   **use\_pyo3** (_bool_ _,_ _default False_) – If the logging subsystem should be initialized via pyo3, this isn’t recommended for backtesting as the performance is much lower but can be useful for seeing logs originating from Rust.
    *   **clear\_log\_file** (_bool_ _,_ _default False_) – If the log file name should be cleared before being used (e.g. for testing). Only applies if log\_file\_name is not `None`.

#### log\_level _: str_

#### log\_level\_file _: str | None_

#### log\_directory _: str | None_

#### log\_file\_name _: str | None_

#### log\_file\_format _: str | None_

#### log\_file\_max\_size _: Annotated\[int, msgspec.Meta(gt=0)\] | None_

#### log\_file\_max\_backup\_count _: Annotated\[int, msgspec.Meta(ge=0)\]_

#### log\_colors _: bool_

#### log\_component\_levels _: dict\[str, str\] | None_

#### log\_components\_only _: bool_

#### bypass\_logging _: bool_

#### print\_config _: bool_

#### use\_pyo3 _: bool_

#### clear\_log\_file _: bool_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: ImportableFactoryConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Represents an importable (JSON) factory config.

#### path _: str_

#### create()

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: ImportableConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Represents an importable configuration (typically live data client or live execution client).

#### path _: str_

#### config _: dict_

#### factory _: [ImportableFactoryConfig](#nautilus_trader.common.config.ImportableFactoryConfig) | None_

### _static_ is\_importable(data: dict) → bool

#### create()

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Data

## Class: DataEngineConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for `DataEngine` instances.

*   **Parameters:**
    *   **time\_bars\_interval\_type** (_str_ _,_ _default 'left-open'_) – Determines the type of interval used for time aggregation.
        *   ‘left-open’: start time is excluded and end time is included (default).
        *   ‘right-open’: start time is included and end time is excluded.
    *   **time\_bars\_timestamp\_on\_close** (_bool_ _,_ _default True_) – If time bar aggregators will timestamp ts\_event on bar close. If False, then will timestamp on bar open.
    *   **time\_bars\_skip\_first\_non\_full\_bar** (_bool_ _,_ _default False_) – If time bar aggregators will skip emitting a bar if the aggregation starts mid-interval.
    *   **time\_bars\_build\_with\_no\_updates** (_bool_ _,_ _default True_) – If time bar aggregators will build and emit bars with no new market updates.
    *   **time\_bars\_origin\_offset** (_dict_ _\[_[_BarAggregation_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarAggregation) _,_ _pd.Timedelta_ _|_ _pd.DateOffset_ _\]_ _,_ _optional_) – A dictionary mapping time bar aggregations to their origin time offsets.
    *   **time\_bars\_build\_delay** (_int_ _,_ _default 0_) – The time delay (microseconds) before building and emitting a composite bar type. 15 microseconds can be useful in a backtest context, when aggregating internal bars from internal bars several times so all messages are processed before a timer triggers.
    *   **validate\_data\_sequence** (_bool_ _,_ _default False_) – If data objects timestamp sequencing will be validated and handled.
    *   **buffer\_deltas** (_bool_ _,_ _default False_) – If order book deltas should be buffered until the F\_LAST flag is set for a delta.
    *   **emit\_quotes\_from\_book** (_bool_ _,_ _default False_) – If quotes should be emitted on order book updates.
    *   **emit\_quotes\_from\_book\_depths** (_bool_ _,_ _default False_) – If quotes should be emitted on order book depth updates.
    *   **external\_clients** (_list_ _\[_[_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _\]_ _,_ _optional_) – Client IDs representing external data streams. Commands with these client IDs will be published on the message bus only; the data engine will not attempt to forward them to a local DataClient.
    *   **debug** (_bool_ _,_ _default False_) – If debug mode is active (will provide extra debug logging).

#### time\_bars\_interval\_type _: str_

#### time\_bars\_timestamp\_on\_close _: bool_

#### time\_bars\_skip\_first\_non\_full\_bar _: bool_

#### time\_bars\_build\_with\_no\_updates _: bool_

#### time\_bars\_origin\_offset _: dict | None_

#### time\_bars\_build\_delay _: int_

#### validate\_data\_sequence _: bool_

#### buffer\_deltas _: bool_

#### emit\_quotes\_from\_book _: bool_

#### emit\_quotes\_from\_book\_depths _: bool_

#### external\_clients _: list\[[ClientId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)\] | None_

#### debug _: bool_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Execution

## Class: ExecEngineConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for `ExecutionEngine` instances.

*   **Parameters:**
    *   **load\_cache** (_bool_ _,_ _default True_) – If the cache should be loaded on initialization.
    *   **manage\_own\_order\_books** (_bool_ _,_ _default False_) – If the execution engine should maintain own/user order books based on commands and events.
    *   **snapshot\_orders** (_bool_ _,_ _default False_) – If order state snapshot lists are persisted to a backing database. Snapshots will be taken at every order state update (when events are applied).
    *   **snapshot\_positions** (_bool_ _,_ _default False_) – If position state snapshot lists are persisted to a backing database. Snapshots will be taken at position opened, changed and closed (when events are applied). To include the unrealized PnL in the snapshot then quotes for the positions instrument must be available in the cache.
    *   **snapshot\_positions\_interval\_secs** (_PositiveFloat_ _,_ _optional_) – The interval (seconds) at which _additional_ position state snapshots are persisted to a backing database. If `None` then no additional snapshots will be taken. To include unrealized PnL in these snapshots, quotes for the position’s instrument must be available in the cache.
    *   **convert\_quote\_qty\_to\_base** (_bool_ _,_ _default True_) – If quote-denominated order quantities should be converted to base units before submission. Deprecated: future releases will remove this automatic conversion. Set `False` to keep behaviour consistent with venues which expect quote-denominated quantities.
    *   **external\_clients** (_list_ _\[_[_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _\]_ _,_ _optional_) – Client IDs representing external execution streams. Commands with these client IDs will be published on the message bus only; the execution engine will not attempt to forward them to a local ExecutionClient.
    *   **allow\_overfills** (_bool_ _,_ _default False_) – If True, allows order fills that exceed the original order quantity. When an overfill is detected, the order’s `overfill_qty` is set and a warning is logged. When False (default), a ValueError is raised for backward compatibility.
    *   **debug** (_bool_ _,_ _default False_) – If debug mode is active (will provide extra debug logging).

#### load\_cache _: bool_

#### manage\_own\_order\_books _: bool_

#### convert\_quote\_qty\_to\_base _: bool_

#### snapshot\_orders _: bool_

#### snapshot\_positions _: bool_

#### snapshot\_positions\_interval\_secs _: Annotated\[float, msgspec.Meta(gt=0.0)\] | None_

#### external\_clients _: list\[[ClientId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)\] | None_

#### allow\_overfills _: bool_

#### debug _: bool_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: ExecAlgorithmConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

The base model for all execution algorithm configurations.

*   **Parameters:**
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The unique ID for the execution algorithm. If not `None` then will become the execution algorithm ID.
    *   **log\_events** (_bool_ _,_ _default True_) – If events should be logged by the execution algorithm. If False, then only warning events and above are logged.
    *   **log\_commands** (_bool_ _,_ _default True_) – If commands should be logged by the execution algorithm.

#### exec\_algorithm\_id _: [ExecAlgorithmId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) | None_

#### log\_events _: bool_

#### log\_commands _: bool_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: ImportableExecAlgorithmConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for an execution algorithm instance.

*   **Parameters:**
    *   **exec\_algorithm\_path** (_str_) – The fully qualified name of the execution algorithm class.
    *   **config\_path** (_str_) – The fully qualified name of the config class.
    *   **config** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_) – The execution algorithm configuration.

#### exec\_algorithm\_path _: str_

#### config\_path _: str_

#### config _: dict\[str, Any\]_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: ExecAlgorithmFactory

Bases: `object`

Provides execution algorithm creation from importable configurations.

### _static_ create(config: [ImportableExecAlgorithmConfig](#nautilus_trader.execution.config.ImportableExecAlgorithmConfig))

Create an execution algorithm from the given configuration.

*   **Parameters:** **config** ([_ImportableExecAlgorithmConfig_](#nautilus_trader.execution.config.ImportableExecAlgorithmConfig)) – The configuration for the building step.
*   **Return type:** [ExecAlgorithm](/docs/latest/api_reference/execution#nautilus_trader.execution.algorithm.ExecAlgorithm)
*   **Raises:** **TypeError** – If config is not of type ImportableExecAlgorithmConfig.

## Live

## Class: LiveDataEngineConfig

Bases: [`DataEngineConfig`](#nautilus_trader.data.config.DataEngineConfig)

Configuration for `LiveDataEngine` instances.

*   **Parameters:**
    *   **qsize** (_PositiveInt_ _,_ _default 100\_000_) – The queue size for the engines internal queue buffers.
    *   **graceful\_shutdown\_on\_exception** (_bool_ _,_ _default False_) – If the system should perform a graceful shutdown when an unexpected exception occurs during message queue processing (does not include user actor/strategy exceptions).

#### qsize _: PositiveInt_

#### graceful\_shutdown\_on\_exception _: bool_

#### buffer\_deltas _: bool_

#### debug _: bool_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

#### emit\_quotes\_from\_book _: bool_

#### emit\_quotes\_from\_book\_depths _: bool_

#### external\_clients _: list\[[ClientId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)\] | None_

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### time\_bars\_build\_delay _: int_

#### time\_bars\_build\_with\_no\_updates _: bool_

#### time\_bars\_interval\_type _: str_

#### time\_bars\_origin\_offset _: dict | None_

#### time\_bars\_skip\_first\_non\_full\_bar _: bool_

#### time\_bars\_timestamp\_on\_close _: bool_

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

#### validate\_data\_sequence _: bool_

## Class: LiveRiskEngineConfig

Bases: [`RiskEngineConfig`](#nautilus_trader.risk.config.RiskEngineConfig)

Configuration for `LiveRiskEngine` instances.

*   **Parameters:**
    *   **qsize** (_PositiveInt_ _,_ _default 100\_000_) – The queue size for the engines internal queue buffers.
    *   **graceful\_shutdown\_on\_exception** (_bool_ _,_ _default False_) – If the system should perform a graceful shutdown when an unexpected exception occurs during message queue processing (does not include user actor/strategy exceptions).

#### qsize _: Annotated\[int, msgspec.Meta(gt=0)\]_

#### graceful\_shutdown\_on\_exception _: bool_

#### bypass _: bool_

#### debug _: bool_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

#### max\_notional\_per\_order _: dict\[str, int\]_

#### max\_order\_modify\_rate _: str_

#### max\_order\_submit\_rate _: str_

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: LiveExecEngineConfig

Bases: [`ExecEngineConfig`](#nautilus_trader.execution.config.ExecEngineConfig)

Configuration for `LiveExecEngine` instances.

The purpose of the in-flight order check is for live reconciliation, events emitted from the venue may have been lost at some point - leaving an order in an intermediate state, the check can recover these events via status reports.

*   **Parameters:**
    *   **reconciliation** (_bool_ _,_ _default True_) – If execution reconciliation is active at start-up.
    *   **reconciliation\_lookback\_mins** (_NonNegativeInt_ _,_ _optional_) – The maximum lookback minutes to reconcile execution state for. If `None` or 0 then will use the maximum lookback available from the venues.
    *   **reconciliation\_instrument\_ids** (_list_ _\[_[_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _\]_ _,_ _optional_) – An include list of instrument IDs for execution reconciliation. If provided, only these instruments are reconciled. If `None` or empty then all instruments are reconciled.
    *   **filter\_unclaimed\_external\_orders** (_bool_ _,_ _default False_) – If unclaimed order events with an EXTERNAL strategy ID should be filtered/dropped.
    *   **filter\_position\_reports** (_bool_ _,_ _default False_) – If position status reports are filtered from reconciliation. This may be applicable when other nodes are trading the same instrument(s), on the same account - which could cause conflicts in position status.
    *   **filtered\_client\_order\_ids** (_list_ _\[_[_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _\]_ _,_ _optional_) – A list of client order IDs to filter from reconciliation.
    *   **generate\_missing\_orders** (_bool_ _,_ _default True_) – If MARKET order events will be generated during reconciliation to align discrepancies between internal and external positions.
    *   **inflight\_check\_interval\_ms** (_NonNegativeInt_ _,_ _default 2\_000_) – The interval (milliseconds) between checking whether in-flight orders have exceeded their time-in-flight threshold. This should not be set less than the inflight\_check\_threshold\_ms.
    *   **inflight\_check\_threshold\_ms** (_NonNegativeInt_ _,_ _default 5\_000_) – The threshold (milliseconds) beyond which an in-flight orders status is checked with the venue. As a rule of thumb, you shouldn’t consider reducing this setting unless you are colocated with the venue (to avoid the potential for race conditions).
    *   **inflight\_check\_retries** (_NonNegativeInt_ _,_ _default 5_) – The number of retry attempts the engine will make to verify the status of an in-flight order with the venue, should the initial attempt fail.
    *   **own\_books\_audit\_interval\_secs** (_NonNegativeFloat_ _,_ _optional_) – The interval (seconds) between auditing all own books against public order books. The audit will ensure all order statuses are in sync and that no closed orders remain in an own book. Logs all failures as errors.
    *   **open\_check\_interval\_secs** (_PositiveFloat_ _,_ _optional_) – The interval (seconds) between checks for open orders at the venue. If there is a discrepancy then an order status report is generated and reconciled. A recommended setting is between 5-10 seconds, consider API rate limits and the additional request weights. If no value is specified then the open order checking task is not started.
    *   **open\_check\_open\_only** (_bool_ _,_ _default True_) – If True, the **check\_open\_orders** requests only currently open orders from the venue. If False, it requests the entire order history, which can be a heavy API call. This parameter only applies if the **check\_open\_orders** task is running.
    *   **open\_check\_lookback\_mins** (_PositiveInt_ _,_ _default 60_) – The lookback window (minutes) for order status polling during continuous reconciliation. Only orders modified within this time window will be considered for reconciliation.
    *   **open\_check\_threshold\_ms** (_NonNegativeInt_ _,_ _default 5\_000_) – The minimum elapsed time (milliseconds) since the order’s last cached event before the open-order check acts on venue discrepancies (missing, status drift, etc.).
    *   **open\_check\_missing\_retries** (_NonNegativeInt_ _,_ _default 5_) – The maximum number of retries before resolving an order that is open in cache but not found at the venue. This prevents race conditions where orders are resolved too quickly due to network delays or venue processing time.
    *   **max\_single\_order\_queries\_per\_cycle** (_PositiveInt_ _,_ _default 10_) – The maximum number of single-order queries to perform per reconciliation cycle. Prevents rate limit exhaustion when many orders fail bulk query checks.
    *   **single\_order\_query\_delay\_ms** (_NonNegativeInt_ _,_ _default 100_) – The delay (milliseconds) between single-order queries to prevent rate limit exhaustion.
    *   **position\_check\_interval\_secs** (_PositiveFloat_ _,_ _optional_) – The interval (seconds) between checks for position discrepancies between cache and venue. When a discrepancy is detected, the system queries for missing fills that may have been lost. A recommended setting is between 30-60 seconds. If no value is specified then position checking is not started.
    *   **position\_check\_lookback\_mins** (_PositiveInt_ _,_ _default 60_) – The lookback window (minutes) for querying fill reports when a position discrepancy is detected. Only fills within this window will be requested from the venue.
    *   **position\_check\_threshold\_ms** (_NonNegativeInt_ _,_ _default 5\_000_) – The minimum elapsed time (milliseconds) since the position’s last local activity before the position check acts on discrepancies. This prevents race conditions with in-flight fills.
    *   **reconciliation\_startup\_delay\_secs** (_PositiveFloat_ _,_ _default 10.0_) – The additional delay (seconds) applied AFTER startup reconciliation completes before starting the continuous reconciliation loop. This provides time for additional system stabilization after initial reconciliation.
    *   **purge\_closed\_orders\_interval\_mins** (_PositiveInt_ _,_ _optional_) – The interval (minutes) between purging closed orders from the in-memory cache, **will not purge from the database**. If None, closed orders will **not** be automatically purged. A recommended setting is 10-15 minutes for HFT.
    *   **purge\_closed\_orders\_buffer\_mins** (_NonNegativeInt_ _,_ _optional_) – The time buffer (minutes) from when an order was closed before it can be purged. Only orders closed for at least this amount of time will be purged. A recommended setting is 60 minutes for HFT.
    *   **purge\_closed\_positions\_interval\_mins** (_PositiveInt_ _,_ _optional_) – The interval (minutes) between purging closed positions from the in-memory cache, **will not purge from the database**. If None, closed positions will **not** be automatically purged. A recommended setting is 10-15 minutes for HFT.
    *   **purge\_closed\_positions\_buffer\_mins** (_NonNegativeInt_ _,_ _optional_) – The time buffer (minutes) from when a position was closed before it can be purged. Only positions closed for at least this amount of time will be purged. A recommended setting is 60 minutes for HFT.
    *   **purge\_account\_events\_interval\_mins** (_PositiveInt_ _,_ _optional_) – The interval (minutes) between purging account events from the in-memory cache, **will not purge from the database**. If None, closed orders will **not** be automatically purged. A recommended setting is 10-15 minutes for HFT.
    *   **purge\_account\_events\_lookback\_mins** (_NonNegativeInt_ _,_ _optional_) – The time buffer (minutes) from when an account event occurred before it can be purged. Only events outside the lookback window will be purged. A recommended setting is 60 minutes for HFT.
    *   **purge\_from\_database** (_bool_ _,_ _default False_) – If purging operations will also delete from the backing database, in addition to the in-memory cache. **Note:** Currently account events are not purged from the database - pending reimplementation.
    *   **qsize** (_PositiveInt_ _,_ _default 100\_000_) – The queue size for the engines internal queue buffers.
    *   **graceful\_shutdown\_on\_exception** (_bool_ _,_ _default False_) – If the system should perform a graceful shutdown when an unexpected exception occurs during message queue processing (does not include user actor/strategy exceptions).

#### reconciliation _: bool_

#### reconciliation\_lookback\_mins _: NonNegativeInt | None_

#### reconciliation\_instrument\_ids _: list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\] | None_

#### filter\_unclaimed\_external\_orders _: bool_

#### filter\_position\_reports _: bool_

#### filtered\_client\_order\_ids _: list\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)\] | None_

#### generate\_missing\_orders _: bool_

#### inflight\_check\_interval\_ms _: NonNegativeInt_

#### inflight\_check\_threshold\_ms _: NonNegativeInt_

#### inflight\_check\_retries _: NonNegativeInt_

#### own\_books\_audit\_interval\_secs _: PositiveFloat | None_

#### open\_check\_interval\_secs _: PositiveFloat | None_

#### open\_check\_open\_only _: bool_

#### open\_check\_lookback\_mins _: PositiveInt_

#### open\_check\_threshold\_ms _: NonNegativeInt_

#### open\_check\_missing\_retries _: NonNegativeInt_

#### max\_single\_order\_queries\_per\_cycle _: PositiveInt_

#### single\_order\_query\_delay\_ms _: NonNegativeInt_

#### position\_check\_interval\_secs _: PositiveFloat | None_

#### position\_check\_lookback\_mins _: PositiveInt_

#### position\_check\_threshold\_ms _: NonNegativeInt_

#### reconciliation\_startup\_delay\_secs _: PositiveFloat_

#### purge\_closed\_orders\_interval\_mins _: PositiveInt | None_

#### purge\_closed\_orders\_buffer\_mins _: NonNegativeInt | None_

#### purge\_closed\_positions\_interval\_mins _: PositiveInt | None_

#### purge\_closed\_positions\_buffer\_mins _: NonNegativeInt | None_

#### purge\_account\_events\_interval\_mins _: PositiveInt | None_

#### purge\_account\_events\_lookback\_mins _: NonNegativeInt | None_

#### purge\_from\_database _: bool_

#### qsize _: PositiveInt_

#### graceful\_shutdown\_on\_exception _: bool_

#### allow\_overfills _: bool_

#### convert\_quote\_qty\_to\_base _: bool_

#### debug _: bool_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

#### external\_clients _: list\[[ClientId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)\] | None_

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

#### load\_cache _: bool_

#### manage\_own\_order\_books _: bool_

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### snapshot\_orders _: bool_

#### snapshot\_positions _: bool_

#### snapshot\_positions\_interval\_secs _: PositiveFloat | None_

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: RoutingConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for live client message routing.

*   **Parameters:**
    *   **default** (_bool_) – If the client should be registered as the default routing client (when a specific venue routing cannot be found).
    *   **venues** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The venues to register for routing.

#### default _: bool_

#### venues _: frozenset\[str\] | None_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: LiveDataClientConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for `LiveDataClient` instances.

*   **Parameters:**
    *   **handle\_revised\_bars** (_bool_) – If DataClient will emit bar updates when a new bar opens.
    *   **instrument\_provider** ([_InstrumentProviderConfig_](#nautilus_trader.common.config.InstrumentProviderConfig)) – The clients instrument provider configuration.
    *   **routing** ([_RoutingConfig_](#nautilus_trader.live.config.RoutingConfig)) – The clients message routing config.

#### handle\_revised\_bars _: bool_

#### instrument\_provider _: [InstrumentProviderConfig](#nautilus_trader.common.config.InstrumentProviderConfig)_

#### routing _: [RoutingConfig](#nautilus_trader.live.config.RoutingConfig)_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: LiveExecClientConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for `LiveExecutionClient` instances.

*   **Parameters:**
    *   **instrument\_provider** ([_InstrumentProviderConfig_](#nautilus_trader.common.config.InstrumentProviderConfig)) – The clients instrument provider configuration.
    *   **routing** ([_RoutingConfig_](#nautilus_trader.live.config.RoutingConfig)) – The clients message routing config.

#### instrument\_provider _: [InstrumentProviderConfig](#nautilus_trader.common.config.InstrumentProviderConfig)_

#### routing _: [RoutingConfig](#nautilus_trader.live.config.RoutingConfig)_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: ControllerConfig

Bases: [`ActorConfig`](#nautilus_trader.common.config.ActorConfig)

The base model for all controller configurations.

#### component\_id _: [ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId) | None_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

#### log\_commands _: bool_

#### log\_events _: bool_

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: ControllerFactory

Bases: `object`

Provides controller creation from importable configurations.

### _static_ create(config: [ImportableControllerConfig](#nautilus_trader.trading.config.ImportableControllerConfig), trader)

## Class: TradingNodeConfig

Bases: [`NautilusKernelConfig`](#nautilus_trader.system.config.NautilusKernelConfig)

Configuration for `TradingNode` instances.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId) _,_ _default "TRADER-001"_) – The trader ID for the node (must be a name and ID tag separated by a hyphen).
    *   **cache** ([_CacheConfig_](#nautilus_trader.cache.config.CacheConfig) _,_ _optional_) – The cache configuration.
    *   **data\_engine** ([_LiveDataEngineConfig_](#nautilus_trader.live.config.LiveDataEngineConfig) _,_ _optional_) – The live data engine configuration.
    *   **risk\_engine** ([_LiveRiskEngineConfig_](#nautilus_trader.live.config.LiveRiskEngineConfig) _,_ _optional_) – The live risk engine configuration.
    *   **exec\_engine** ([_LiveExecEngineConfig_](#nautilus_trader.live.config.LiveExecEngineConfig) _,_ _optional_) – The live execution engine configuration.
    *   **data\_clients** (_dict_ \*\[\*_str_ _,_ [_ImportableConfig_](#nautilus_trader.common.config.ImportableConfig) _|_ [_LiveDataClientConfig_](#nautilus_trader.live.config.LiveDataClientConfig) _\]_ _,_ _optional_) – The data client configurations.
    *   **exec\_clients** (_dict_ \*\[\*_str_ _,_ [_ImportableConfig_](#nautilus_trader.common.config.ImportableConfig) _|_ [_LiveExecClientConfig_](#nautilus_trader.live.config.LiveExecClientConfig) _\]_ _,_ _optional_) – The execution client configurations.

#### environment _: [Environment](/docs/latest/api_reference/common#nautilus_trader.common.Environment)_

#### trader\_id _: [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)_

#### data\_engine _: [LiveDataEngineConfig](#nautilus_trader.live.config.LiveDataEngineConfig)_

#### risk\_engine _: [LiveRiskEngineConfig](#nautilus_trader.live.config.LiveRiskEngineConfig)_

#### exec\_engine _: [LiveExecEngineConfig](#nautilus_trader.live.config.LiveExecEngineConfig)_

#### data\_clients _: dict\[str, [LiveDataClientConfig](#nautilus_trader.live.config.LiveDataClientConfig)\]_

#### exec\_clients _: dict\[str, [LiveExecClientConfig](#nautilus_trader.live.config.LiveExecClientConfig)\]_

#### actors _: list\[[ImportableActorConfig](#nautilus_trader.common.config.ImportableActorConfig)\]_

#### cache _: [CacheConfig](#nautilus_trader.cache.config.CacheConfig) | None_

#### catalogs _: list\[[DataCatalogConfig](#nautilus_trader.persistence.config.DataCatalogConfig)\]_

#### controller _: [ImportableControllerConfig](#nautilus_trader.trading.config.ImportableControllerConfig) | None_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

#### emulator _: [OrderEmulatorConfig](#nautilus_trader.common.config.OrderEmulatorConfig) | None_

#### exec\_algorithms _: list\[[ImportableExecAlgorithmConfig](#nautilus_trader.execution.config.ImportableExecAlgorithmConfig)\]_

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### instance\_id _: [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) | None_

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

#### load\_state _: bool_

#### logging _: [LoggingConfig](#nautilus_trader.common.config.LoggingConfig) | None_

#### loop\_debug _: bool_

#### message\_bus _: [MessageBusConfig](#nautilus_trader.common.config.MessageBusConfig) | None_

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### portfolio _: PortfolioConfig | None_

#### save\_state _: bool_

#### strategies _: list\[[ImportableStrategyConfig](#nautilus_trader.trading.config.ImportableStrategyConfig)\]_

#### streaming _: [StreamingConfig](#nautilus_trader.persistence.config.StreamingConfig) | None_

#### timeout\_connection _: PositiveFloat_

#### timeout\_disconnection _: PositiveFloat_

#### timeout\_portfolio _: PositiveFloat_

#### timeout\_post\_stop _: PositiveFloat_

#### timeout\_reconciliation _: PositiveFloat_

#### timeout\_shutdown _: PositiveFloat_

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Persistence

## Class: StreamingConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for streaming live or backtest runs to the catalog in feather format.

*   **Parameters:**
    *   **catalog\_path** (_str_) – The path to the data catalog.
    *   **fs\_protocol** (_str_ _,_ _optional_) – The fsspec filesystem protocol for the catalog.
    *   **fs\_storage\_options** (_dict_ _,_ _optional_) – The fsspec storage options.
    *   **fs\_rust\_storage\_options** (_dict_ _,_ _optional_) – The fsspec storage options for the Rust backend.
    *   **flush\_interval\_ms** (_int_ _,_ _optional_) – The flush interval (milliseconds) for writing chunks.
    *   **replace\_existing** (_bool_ _,_ _default False_) – If any existing feather files should be replaced.
    *   **include\_types** (_list_ \*\[\*_type_ _\]_ _,_ _optional_) – A list of Arrow serializable types to write. If this is specified then **only** the included types will be written.
    *   **rotation\_mode** ([_RotationMode_](/docs/latest/api_reference/persistence#nautilus_trader.persistence.writer.RotationMode) _,_ _default RotationMode.NO\_ROTATION_) – The mode for file rotation.
    *   **max\_file\_size** (_int_ _,_ _default 1GB_) – The maximum file size in bytes before rotation (for SIZE mode).
    *   **rotation\_interval** (_pd.Timedelta_ _,_ _optional_) – The time interval for file rotation (for INTERVAL mode and SCHEDULED\_DATES mode).
    *   **rotation\_time** (_time_ _,_ _default 00:00_) – The time of day for file rotation (for SCHEDULED\_DATES mode).
    *   **rotation\_timezone** (_str_ _,_ _default 'UTC'_) – The timezone for rotation calculations (for SCHEDULED\_DATES mode).

#### catalog\_path _: str_

#### fs\_protocol _: str | None_

#### fs\_storage\_options _: dict | None_

#### fs\_rust\_storage\_options _: dict | None_

#### flush\_interval\_ms _: int | None_

#### replace\_existing _: bool_

#### include\_types _: list\[type\] | None_

#### rotation\_mode _: [RotationMode](/docs/latest/api_reference/persistence#nautilus_trader.persistence.writer.RotationMode)_

#### max\_file\_size _: int_

#### rotation\_interval _: Timedelta | None_

#### rotation\_time _: time_

#### rotation\_timezone _: str_

### _property_ fs

#### as\_catalog()

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: DataCatalogConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for a data catalog.

*   **Parameters:**
    *   **path** (_str_) – The path to the data catalog.
    *   **fs\_protocol** (_str_ _,_ _optional_) – The fsspec file system protocol for the data catalog.
    *   **fs\_storage\_options** (_dict_ _,_ _optional_) – The fsspec storage options for the data catalog.
    *   **fs\_rust\_storage\_options** (_dict_ _,_ _optional_) – The fsspec storage options for the Rust backend.

#### path _: str_

#### fs\_protocol _: str | None_

#### fs\_storage\_options _: dict | None_

#### fs\_rust\_storage\_options _: dict | None_

#### name _: str | None_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Risk

## Class: RiskEngineConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for `RiskEngine` instances.

*   **Parameters:**
    *   **bypass** (_bool_ _,_ _default False_) – If True, then will bypass all pre-trade risk checks and rate limits (will still check for duplicate IDs).
    *   **max\_order\_submit\_rate** (_str_ _,_ _default 100/00:00:01_) – The maximum rate of submit order commands per timedelta.
    *   **max\_order\_modify\_rate** (_str_ _,_ _default 100/00:00:01_) – The maximum rate of modify order commands per timedelta.
    *   **max\_notional\_per\_order** (_dict_ \*\[\*_str_ _,_ _int_ _\]_ _,_ _default empty dict_) – The maximum notional value of an order per instrument ID. The value should be a valid decimal format.
    *   **debug** (_bool_ _,_ _default False_) – If debug mode is active (will provide extra debug logging).

#### bypass _: bool_

#### max\_order\_submit\_rate _: str_

#### max\_order\_modify\_rate _: str_

#### max\_notional\_per\_order _: dict\[str, int\]_

#### debug _: bool_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## System

## Class: NautilusKernelConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for a `NautilusKernel` core system instance.

*   **Parameters:**
    *   **environment** (Environment { `BACKTEST`, `SANDBOX`, `LIVE` }) – The kernel environment context.
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the kernel (must be a name and ID tag separated by a hyphen).
    *   **instance\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The unique instance identifier for the kernel.
    *   **cache** ([_CacheConfig_](#nautilus_trader.cache.config.CacheConfig) _,_ _optional_) – The cache configuration.
    *   **message\_bus** ([_MessageBusConfig_](#nautilus_trader.common.config.MessageBusConfig) _,_ _optional_) – The message bus configuration.
    *   **data\_engine** ([_DataEngineConfig_](#nautilus_trader.data.config.DataEngineConfig) _,_ _optional_) – The data engine configuration.
    *   **risk\_engine** ([_RiskEngineConfig_](#nautilus_trader.risk.config.RiskEngineConfig) _,_ _optional_) – The risk engine configuration.
    *   **exec\_engine** ([_ExecEngineConfig_](#nautilus_trader.execution.config.ExecEngineConfig) _,_ _optional_) – The execution engine configuration.
    *   **portfolio** (_PortfolioConfig_ _,_ _optional_) – The portfolio configuration.
    *   **emulator** ([_OrderEmulatorConfig_](#nautilus_trader.common.config.OrderEmulatorConfig) _,_ _optional_) – The order emulator configuration.
    *   **streaming** ([_StreamingConfig_](#nautilus_trader.persistence.config.StreamingConfig) _,_ _optional_) – The configuration for streaming to feather files.
    *   **catalogs** (_list_ _\[_[_DataCatalogConfig_](#nautilus_trader.persistence.config.DataCatalogConfig) _\]_ _,_ _optional_) – The list of data catalog configurations.
    *   **actors** (_list_ _\[_[_ImportableActorConfig_](#nautilus_trader.common.config.ImportableActorConfig) _\]_) – The actor configurations for the kernel.
    *   **strategies** (_list_ _\[_[_ImportableStrategyConfig_](#nautilus_trader.trading.config.ImportableStrategyConfig) _\]_) – The strategy configurations for the kernel.
    *   **exec\_algorithms** (_list_ _\[_[_ImportableExecAlgorithmConfig_](#nautilus_trader.execution.config.ImportableExecAlgorithmConfig) _\]_) – The execution algorithm configurations for the kernel.
    *   **controller** ([_ImportableControllerConfig_](#nautilus_trader.trading.config.ImportableControllerConfig) _,_ _optional_) – The trader controller for the kernel.
    *   **load\_state** (_bool_ _,_ _default True_) – If trading strategy state should be loaded from the database on start.
    *   **save\_state** (_bool_ _,_ _default True_) – If trading strategy state should be saved to the database on stop.
    *   **loop\_debug** (_bool_ _,_ _default False_) – If the asyncio event loop should be in debug mode.
    *   **logging** ([_LoggingConfig_](#nautilus_trader.common.config.LoggingConfig) _,_ _optional_) – The logging configuration for the kernel.
    *   **timeout\_connection** (_PositiveFloat_ _,_ _default 60_) – The timeout (seconds) for all clients to connect and initialize.
    *   **timeout\_reconciliation** (_PositiveFloat_ _,_ _default 30_) – The timeout (seconds) for execution state to reconcile.
    *   **timeout\_portfolio** (_PositiveFloat_ _,_ _default 10_) – The timeout (seconds) for portfolio to initialize margins and unrealized PnLs.
    *   **timeout\_disconnection** (_PositiveFloat_ _,_ _default 10_) – The timeout (seconds) for all engine clients to disconnect.
    *   **timeout\_post\_stop** (_PositiveFloat_ _,_ _default 10_) – The timeout (seconds) after stopping the node to await residual events before final shutdown.
    *   **timeout\_shutdown** (_PositiveFloat_ _,_ _default 5_) – The timeout (seconds) to await pending tasks cancellation during shutdown.

#### environment _: [Environment](/docs/latest/api_reference/common#nautilus_trader.common.Environment)_

#### trader\_id _: [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)_

#### instance\_id _: [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.uuid.UUID4) | None_

#### cache _: [CacheConfig](#nautilus_trader.cache.config.CacheConfig) | None_

#### message\_bus _: [MessageBusConfig](#nautilus_trader.common.config.MessageBusConfig) | None_

#### data\_engine _: [DataEngineConfig](#nautilus_trader.data.config.DataEngineConfig) | None_

#### risk\_engine _: [RiskEngineConfig](#nautilus_trader.risk.config.RiskEngineConfig) | None_

#### exec\_engine _: [ExecEngineConfig](#nautilus_trader.execution.config.ExecEngineConfig) | None_

#### portfolio _: PortfolioConfig | None_

#### emulator _: [OrderEmulatorConfig](#nautilus_trader.common.config.OrderEmulatorConfig) | None_

#### streaming _: [StreamingConfig](#nautilus_trader.persistence.config.StreamingConfig) | None_

#### catalogs _: list\[[DataCatalogConfig](#nautilus_trader.persistence.config.DataCatalogConfig)\]_

#### actors _: list\[[ImportableActorConfig](#nautilus_trader.common.config.ImportableActorConfig)\]_

#### strategies _: list\[[ImportableStrategyConfig](#nautilus_trader.trading.config.ImportableStrategyConfig)\]_

#### exec\_algorithms _: list\[[ImportableExecAlgorithmConfig](#nautilus_trader.execution.config.ImportableExecAlgorithmConfig)\]_

#### controller _: [ImportableControllerConfig](#nautilus_trader.trading.config.ImportableControllerConfig) | None_

#### load\_state _: bool_

#### save\_state _: bool_

#### loop\_debug _: bool_

#### logging _: [LoggingConfig](#nautilus_trader.common.config.LoggingConfig) | None_

#### timeout\_connection _: Annotated\[float, msgspec.Meta(gt=0.0)\]_

#### timeout\_reconciliation _: Annotated\[float, msgspec.Meta(gt=0.0)\]_

#### timeout\_portfolio _: Annotated\[float, msgspec.Meta(gt=0.0)\]_

#### timeout\_disconnection _: Annotated\[float, msgspec.Meta(gt=0.0)\]_

#### timeout\_post\_stop _: Annotated\[float, msgspec.Meta(gt=0.0)\]_

#### timeout\_shutdown _: Annotated\[float, msgspec.Meta(gt=0.0)\]_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Trading

## Class: StrategyConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

The base model for all trading strategy configurations.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The unique ID for the strategy. Will become the strategy ID if not None.
    *   **order\_id\_tag** (_str_ _,_ _optional_) – The unique order ID tag for the strategy. Must be unique amongst all running strategies for a particular trader ID.
    *   **use\_uuid\_client\_order\_ids** (_bool_ _,_ _default False_) – If UUID4’s should be used for client order ID values.
    *   **use\_hyphens\_in\_client\_order\_ids** (_bool_ _,_ _default True_) – If hyphens should be used in generated client order ID values.
    *   **oms\_type** (_OmsType_ _,_ _optional_) – The order management system type for the strategy. This will determine how the ExecutionEngine handles position IDs.
    *   **external\_order\_claims** (_list_ _\[_[_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _\]_ _,_ _optional_) – The external order claim instrument IDs. External orders for matching instrument IDs will be associated with (claimed by) the strategy.
    *   **manage\_contingent\_orders** (_bool_ _,_ _default False_) – If OUO and OCO **open** contingent orders should be managed automatically by the strategy. Any emulated orders which are active local will be managed by the OrderEmulator instead.
    *   **manage\_gtd\_expiry** (_bool_ _,_ _default False_) – If all order GTD time in force expirations should be managed by the strategy. If True, then will ensure open orders have their GTD timers re-activated on start.
    *   **log\_events** (_bool_ _,_ _default True_) – If events should be logged by the strategy. If False, then only warning events and above are logged.
    *   **log\_commands** (_bool_ _,_ _default True_) – If commands should be logged by the strategy.
    *   **log\_rejected\_due\_post\_only\_as\_warning** (_bool_ _,_ _default True_) – If order rejected events where due\_post\_only is True should be logged as warnings.

#### strategy\_id _: [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) | None_

#### order\_id\_tag _: str | None_

#### use\_uuid\_client\_order\_ids _: bool_

#### use\_hyphens\_in\_client\_order\_ids _: bool_

#### oms\_type _: str | None_

#### external\_order\_claims _: list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\] | None_

#### manage\_contingent\_orders _: bool_

#### manage\_gtd\_expiry _: bool_

#### log\_events _: bool_

#### log\_commands _: bool_

#### log\_rejected\_due\_post\_only\_as\_warning _: bool_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: ImportableStrategyConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for a trading strategy instance.

*   **Parameters:**
    *   **strategy\_path** (_str_) – The fully qualified name of the strategy class.
    *   **config\_path** (_str_) – The fully qualified name of the config class.
    *   **config** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_) – The strategy configuration.

#### strategy\_path _: str_

#### config\_path _: str_

#### config _: dict\[str, Any\]_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

## Class: StrategyFactory

Bases: `object`

Provides strategy creation from importable configurations.

### _static_ create(config: [ImportableStrategyConfig](#nautilus_trader.trading.config.ImportableStrategyConfig))

Create a trading strategy from the given configuration.

*   **Parameters:** **config** ([_ImportableStrategyConfig_](#nautilus_trader.trading.config.ImportableStrategyConfig)) – The configuration for the building step.
*   **Return type:** [Strategy](/docs/latest/api_reference/trading#nautilus_trader.trading.Strategy)
*   **Raises:** **TypeError** – If config is not of type ImportableStrategyConfig.

## Class: ImportableControllerConfig

Bases: [`NautilusConfig`](#nautilus_trader.common.config.NautilusConfig)

Configuration for a controller instance.

*   **Parameters:**
    *   **controller\_path** (_str_) – The fully qualified name of the controller class.
    *   **config\_path** (_str_) – The fully qualified name of the config class.
    *   **config** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_) – The controller configuration.

#### controller\_path _: str_

#### config\_path _: str_

#### config _: dict_

#### dict() → dict\[str, Any\]

Return a dictionary representation of the configuration.

*   **Return type:** dict\[str, Any\]

### _classmethod_ fully\_qualified\_name() → str

Return the fully qualified name for the NautilusConfig class.

*   **Return type:** str

### _property_ id _: str_

Return the hashed identifier for the configuration.

*   **Return type:** str

#### json() → bytes

Return serialized JSON encoded bytes.

*   **Return type:** bytes

#### json\_primitives() → dict\[str, Any\]

Return a dictionary representation of the configuration with JSON primitive types as values.

*   **Return type:** dict\[str, Any\]

### _classmethod_ json\_schema() → dict\[str, Any\]

Generate a JSON schema for this configuration class.

*   **Return type:** dict\[str, Any\]

### _classmethod_ parse(raw: bytes | str) → Any

Return a decoded object of the given cls.

*   **Parameters:**
    *   **cls** (_type_) – The type to decode to.
    *   **raw** (_bytes_ _or_ _str_) – The raw bytes or JSON string to decode.
*   **Return type:** Any

#### validate() → bool

Return whether the configuration can be represented as valid JSON.

*   **Return type:** bool

---

