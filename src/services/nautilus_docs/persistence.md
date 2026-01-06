

# Persistence

The persistence subpackage handles data storage and retrieval, mainly to support backtesting.

## Class: BaseDataCatalog

Bases: `ABC`

Provides a abstract base class for a queryable data catalog.

### _abstractmethod classmethod_ from\_env() → [BaseDataCatalog](#nautilus_trader.persistence.catalog.base.BaseDataCatalog)

### _abstractmethod classmethod_ from\_uri(uri: str, storage\_options: dict\[str, str\] | None = None) → [BaseDataCatalog](#nautilus_trader.persistence.catalog.base.BaseDataCatalog)

#### instruments(instrument\_type: type | None = None, instrument\_ids: list\[str\] | None = None, \*\*kwargs: Any) → list\[[Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.base.Instrument)\]

#### instrument\_status(instrument\_ids: list\[str\] | None = None, \*\*kwargs: Any) → list\[[InstrumentStatus](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentStatus)\]

#### instrument\_closes(instrument\_ids: list\[str\] | None = None, \*\*kwargs: Any) → list\[[InstrumentClose](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentClose)\]

#### order\_book\_deltas(instrument\_ids: list\[str\] | None = None, batched: bool = False, \*\*kwargs: Any) → list\[[OrderBookDelta](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDelta)\] | list\[[OrderBookDeltas](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDeltas)\]

#### order\_book\_depth10(instrument\_ids: list\[str\] | None = None, \*\*kwargs: Any) → list\[[OrderBookDepth10](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDepth10)\]

#### quote\_ticks(instrument\_ids: list\[str\] | None = None, \*\*kwargs: Any) → list\[[QuoteTick](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)\]

#### trade\_ticks(instrument\_ids: list\[str\] | None = None, \*\*kwargs: Any) → list\[[TradeTick](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)\]

#### bars(bar\_types: list\[str\] | None = None, instrument\_ids: list\[str\] | None = None, \*\*kwargs: Any) → list\[[Bar](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)\]

#### custom\_data(cls: type, instrument\_ids: list\[str\] | None = None, as\_nautilus: bool = False, metadata: dict | None = None, \*\*kwargs: Any) → list\[[CustomData](/docs/latest/api_reference/model/data#nautilus_trader.model.data.CustomData)\]

### _abstractmethod_ query(data\_cls: type, identifiers: list\[str\] | None = None, \*\*kwargs: Any) → list\[[Data](/docs/latest/api_reference/core#nautilus_trader.core.Data)\]

### _abstractmethod_ query\_first\_timestamp(data\_cls: type, identifier: str | None = None) → Timestamp | None

### _abstractmethod_ query\_last\_timestamp(data\_cls: type, identifier: str | None = None) → Timestamp | None

### _abstractmethod_ list\_data\_types() → list\[str\]

#### list\_generic\_data\_types() → list\[str\]

### _abstractmethod_ list\_backtest\_runs() → list\[str\]

### _abstractmethod_ list\_live\_runs() → list\[str\]

### _abstractmethod_ read\_live\_run(instance\_id: str, \*\*kwargs: Any) → list\[str\] | dict\[str, list\[[Data](/docs/latest/api_reference/core#nautilus_trader.core.Data)\]\]

### _abstractmethod_ read\_backtest(instance\_id: str, \*\*kwargs: Any) → list\[str\] | dict\[str, list\[[Data](/docs/latest/api_reference/core#nautilus_trader.core.Data)\]\]

## Class: FeatherFile

Bases: `NamedTuple`

FeatherFile(path, class\_name)

#### path _: str_

Alias for field number 0

### class\_name _: str_

Alias for field number 1

#### count(value,)

Return number of occurrences of value.

#### index(value, start=0, stop=9223372036854775807,)

Return first index of value.

Raises ValueError if the value is not present.

## Class: ParquetDataCatalog

Bases: [`BaseDataCatalog`](#nautilus_trader.persistence.catalog.base.BaseDataCatalog)

Provides a queryable data catalog persisted to files in Parquet (Arrow) format.

*   **Parameters:**
    *   **path** (_PathLike_ \*\[\*_str_ _\]_ _|_ _str_) – The root path for this data catalog. Must exist and must be an absolute path.
    *   **fs\_protocol** (_str_ _,_ _default 'file'_) – The filesystem protocol used by fsspec to handle file operations. This determines how the data catalog interacts with storage, be it local filesystem, cloud storage, or others. Common protocols include ‘file’ for local storage, ‘s3’ for Amazon S3, and ‘gcs’ for Google Cloud Storage. If not provided, it defaults to ‘file’, meaning the catalog operates on the local filesystem.
    *   **fs\_storage\_options** (_dict_ _,_ _optional_) – The fs storage options.
    *   **fs\_rust\_storage\_options** (_dict_ \*\[\*_str_ _,_ _str_ _\]_ _,_ _optional_) – Storage-specific configuration options for the rust backend. Defaults to what is used for fs\_storage\_options if not specified.
    *   **max\_rows\_per\_group** (_int_ _,_ _default 5000_) – The maximum number of rows per group. If the value is greater than 0, then the dataset writer may split up large incoming batches into multiple row groups.
    *   **show\_query\_paths** (_bool_ _,_ _default False_) – If globed query paths should be printed to stdout.

#### WARNING

The data catalog is not threadsafe. Using it in a multithreaded environment can lead to unexpected behavior.

### _classmethod_ from\_env() → [ParquetDataCatalog](#nautilus_trader.persistence.catalog.parquet.ParquetDataCatalog)

Create a data catalog instance by accessing the ‘NAUTILUS\_PATH’ environment variable.

*   **Return type:** [ParquetDataCatalog](#nautilus_trader.persistence.catalog.parquet.ParquetDataCatalog)
*   **Raises:** **OSError** – If the ‘NAUTILUS\_PATH’ environment variable is not set.

### _classmethod_ from\_uri(uri: str, fs\_storage\_options: dict\[str, str\] | None = None, fs\_rust\_storage\_options: dict\[str, str\] | None = None) → [ParquetDataCatalog](#nautilus_trader.persistence.catalog.parquet.ParquetDataCatalog)

Create a data catalog instance from the given uri with optional storage options.

*   **Parameters:**
    *   **uri** (_str_) – The URI string for the backing path.
    *   **fs\_storage\_options** (_dict_ \*\[\*_str_ _,_ _str_ _\]_ _,_ _optional_) – Storage-specific configuration options. For S3: endpoint\_url, region, access\_key\_id, secret\_access\_key, session\_token, etc. For GCS: service\_account\_path, service\_account\_key, project\_id, etc. For Azure: account\_name, account\_key, sas\_token, etc.
    *   **fs\_rust\_storage\_options** (_dict_ \*\[\*_str_ _,_ _str_ _\]_ _,_ _optional_) – Storage-specific configuration options for the rust backend. Defaults to what is used for fs\_storage\_options if not specified.
*   **Return type:** [ParquetDataCatalog](#nautilus_trader.persistence.catalog.parquet.ParquetDataCatalog)

#### write\_data(data: list\[[Data](/docs/latest/api_reference/core#nautilus_trader.core.Data) | [Event](/docs/latest/api_reference/core#nautilus_trader.core.message.Event)\] | list\[OrderBookDelta | OrderBookDepth10 | QuoteTick | TradeTick | Bar\], start: int | None = None, end: int | None = None, skip\_disjoint\_check: bool = False) → None

Write the given data to the catalog.

The function categorizes the data based on their class name and, when applicable, their associated instrument ID. It then delegates the actual writing process to the write\_chunk method.

*   **Parameters:**
    *   **data** (_list_ _\[_[_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data) _|_ [_Event_](/docs/latest/api_reference/core#nautilus_trader.core.Event) _\]_) – The data or event objects to be written to the catalog.
    *   **start** (_int_ _,_ _optional_) – The start timestamp for the data chunk.
    *   **end** (_int_ _,_ _optional_) – The end timestamp for the data chunk.
    *   **skip\_disjoint\_check** (_bool_ _,_ _default False_) – If True, skip the disjoint intervals check.

#### WARNING

Any existing data which already exists under a filename will be overwritten.

*   **Raises:** **ValueError** – If data of the same type is not monotonically increasing (or non-decreasing) based on ts\_init.

#### extend\_file\_name(data\_cls: type\[[Data](/docs/latest/api_reference/core#nautilus_trader.core.Data)\], identifier: str | None = None, start: int | None = None, end: int | None = None)

Extend the timestamp range of an existing parquet file by renaming it.

This method looks for parquet files that are adjacent to the specified timestamp range and renames them to include the new range. It’s useful for extending existing files without having to rewrite them when a query returns an empty list.

*   **Parameters:**
    *   **data\_cls** (_type_ _\[_[_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data) _\]_) – The data class type to extend files for.
    *   **identifier** (_str_ _,_ _optional_) – The instrument ID to filter files by. If None, applies to all instruments.
    *   **start** (_int_ _,_ _optional_) – The start timestamp (nanoseconds) of the new range.
    *   **end** (_int_ _,_ _optional_) – The end timestamp (nanoseconds) of the new range.

#### reset\_all\_file\_names() → None

Reset the filenames of all parquet files in the catalog to match their actual content timestamps.

This method identifies all leaf directories in the catalog that contain parquet files and resets their filenames to accurately reflect the minimum and maximum timestamps of the data they contain. It does this by examining the parquet metadata for each file and renaming the file to follow the pattern ‘{first\_timestamp}-{last\_timestamp}.parquet’.

This is useful when file names may have become inconsistent with their content, for example after manual file operations or data corruption. It ensures that query operations that rely on filename-based filtering will work correctly.

#### reset\_data\_file\_names(data\_cls: type, identifier: str | None = None) → None

Reset the filenames of parquet files for a specific data class and instrument ID.

This method resets the filenames of parquet files for the specified data class and identifier to accurately reflect the minimum and maximum timestamps of the data they contain. It examines the parquet metadata for each file and renames the file to follow the pattern ‘{first\_timestamp}-{last\_timestamp}.parquet’.

*   **Parameters:**
    *   **data\_cls** (_type_) – The data class type to reset filenames for (e.g., QuoteTick, TradeTick, Bar).
    *   **identifier** (_str_ _,_ _optional_) – The specific identifier (instrument ID, etc) to reset filenames for. If None, resets filenames for all instruments of the specified data class.

#### consolidate\_catalog(start: int | str | float | None = None, end: int | str | float | None = None, ensure\_contiguous\_files: bool = True, deduplicate: bool = False) → None

Consolidate all parquet files across the entire catalog within the specified time range.

This method identifies all leaf directories in the catalog that contain parquet files and consolidates them. A leaf directory is one that contains files but no subdirectories. This is a convenience method that effectively calls consolidate\_data for all data types and instrument IDs in the catalog.

*   **Parameters:**
    *   **start** (_TimestampLike_ _,_ _optional_) – The start timestamp for the consolidation range. Only files with timestamps greater than or equal to this value will be consolidated. If None, all files from the beginning of time will be considered.
    *   **end** (_TimestampLike_ _,_ _optional_) – The end timestamp for the consolidation range. Only files with timestamps less than or equal to this value will be consolidated. If None, all files up to the end of time will be considered.
    *   **ensure\_contiguous\_files** (_bool_ _,_ _default True_) – If True, ensures that files have contiguous timestamps before consolidation.
    *   **deduplicate** (_bool_ _,_ _default False_) – If True, removes duplicate rows from the consolidated file.

#### consolidate\_data(data\_cls: type, identifier: str | None = None, start: int | str | float | None = None, end: int | str | float | None = None, ensure\_contiguous\_files: bool = True, deduplicate: bool = False) → None

Consolidate multiple parquet files for a specific data class and instrument ID into a single file.

This method identifies all parquet files within the specified time range for the given data class and instrument ID, then combines them into a single parquet file. This helps improve query performance and reduces storage overhead by eliminating small fragmented files.

*   **Parameters:**
    *   **data\_cls** (_type_) – The data class type to consolidate (e.g., QuoteTick, TradeTick, Bar).
    *   **identifier** (_str_ _,_ _optional_) – The specific instrument ID to consolidate data for. If None, consolidates data for all instruments of the specified data class.
    *   **start** (_TimestampLike_ _,_ _optional_) – The start timestamp for the consolidation range. Only files with timestamps greater than or equal to this value will be consolidated. If None, all files from the beginning of time will be considered.
    *   **end** (_TimestampLike_ _,_ _optional_) – The end timestamp for the consolidation range. Only files with timestamps less than or equal to this value will be consolidated. If None, all files up to the end of time will be considered.
    *   **ensure\_contiguous\_files** (_bool_ _,_ _default True_) – If True, ensures that files have contiguous timestamps before consolidation.
    *   **deduplicate** (_bool_ _,_ _default False_) – If True, removes duplicate rows from the consolidated file.

#### consolidate\_catalog\_by\_period(period: Timedelta = Timedelta('1 days 00:00:00'), start: int | str | float | None = None, end: int | str | float | None = None, ensure\_contiguous\_files: bool = True) → None

Consolidate all parquet files across the entire catalog by splitting them into fixed time periods.

This method identifies all leaf directories in the catalog that contain parquet files and consolidates them by period. A leaf directory is one that contains files but no subdirectories. This is a convenience method that effectively calls consolidate\_data\_by\_period for all data types and instrument IDs in the catalog.

*   **Parameters:**
    *   **period** (_pd.Timedelta_ _,_ _default pd.Timedelta_ \*(\*_days=1_ _)_) – The period duration for consolidation. Default is 1 day. Examples: pd.Timedelta(hours=1), pd.Timedelta(days=7), pd.Timedelta(minutes=30)
    *   **start** (_TimestampLike_ _,_ _optional_) – The start timestamp for the consolidation range. Only files with timestamps greater than or equal to this value will be consolidated. If None, all files from the beginning of time will be considered.
    *   **end** (_TimestampLike_ _,_ _optional_) – The end timestamp for the consolidation range. Only files with timestamps less than or equal to this value will be consolidated. If None, all files up to the end of time will be considered.
    *   **ensure\_contiguous\_files** (_bool_ _,_ _default True_) – If True, uses period boundaries for file naming. If False, uses actual data timestamps for file naming.

#### consolidate\_data\_by\_period(data\_cls: type, identifier: str | None = None, period: Timedelta = Timedelta('1 days 00:00:00'), start: int | str | float | None = None, end: int | str | float | None = None, ensure\_contiguous\_files: bool = True) → None

Consolidate data files by splitting them into fixed time periods.

This method queries data by period and writes consolidated files immediately, using the skip\_disjoint\_check parameter to avoid interval conflicts during the consolidation process. When start/end boundaries intersect existing files, the function automatically splits those files to preserve all data.

*   **Parameters:**
    *   **data\_cls** (_type_) – The data class type to consolidate.
    *   **identifier** (_str_ _,_ _optional_) – The instrument ID to consolidate. If None, consolidates all instruments.
    *   **period** (_pd.Timedelta_ _,_ _default pd.Timedelta_ \*(\*_days=1_ _)_) – The period duration for consolidation. Default is 1 day. Examples: pd.Timedelta(hours=1), pd.Timedelta(days=7), pd.Timedelta(minutes=30)
    *   **start** (_TimestampLike_ _,_ _optional_) – The start timestamp for consolidation range. If None, uses earliest available data. If specified and intersects existing files, those files will be split to preserve data outside the consolidation range.
    *   **end** (_TimestampLike_ _,_ _optional_) – The end timestamp for consolidation range. If None, uses latest available data. If specified and intersects existing files, those files will be split to preserve data outside the consolidation range.
    *   **ensure\_contiguous\_files** (_bool_ _,_ _default True_) – If True, uses period boundaries for file naming. If False, uses actual data timestamps for file naming.

#### delete\_catalog\_range(start: int | str | float | None = None, end: int | str | float | None = None) → None

Delete data within a specified time range across the entire catalog.

This method identifies all leaf directories in the catalog that contain parquet files and deletes data within the specified time range from each directory. A leaf directory is one that contains files but no subdirectories. This is a convenience method that effectively calls delete\_data\_range for all data types and instrument IDs in the catalog.

*   **Parameters:**
    *   **start** (_TimestampLike_ _,_ _optional_) – The start timestamp for the deletion range. If None, deletes from the beginning.
    *   **end** (_TimestampLike_ _,_ _optional_) – The end timestamp for the deletion range. If None, deletes to the end.

#### delete\_data\_range(data\_cls: type, identifier: str | None = None, start: int | str | float | None = None, end: int | str | float | None = None) → None

Delete data within a specified time range for a specific data class and instrument.

This method identifies all parquet files that intersect with the specified time range and handles them appropriately:

*   Files completely within the range are deleted
*   Files partially overlapping the range are split to preserve data outside the range
*   The original intersecting files are removed after processing

*   **Parameters:**
    *   **data\_cls** (_type_) – The data class type to delete data for (e.g., QuoteTick, TradeTick, Bar).
    *   **identifier** (_str_ _,_ _optional_) – The instrument identifier to delete data for. If None, deletes data across all instruments for the specified data class.
    *   **start** (_TimestampLike_ _,_ _optional_) – The start timestamp for the deletion range. If None, deletes from the beginning.
    *   **end** (_TimestampLike_ _,_ _optional_) – The end timestamp for the deletion range. If None, deletes to the end.

#### query(data\_cls: type, identifiers: list\[str\] | None = None, start: int | str | float | None = None, end: int | str | float | None = None, where: str | None = None, files: list\[str\] | None = None, \*\*kwargs: Any) → list\[[Data](/docs/latest/api_reference/core#nautilus_trader.core.Data) | [CustomData](/docs/latest/api_reference/model/data#nautilus_trader.model.data.CustomData)\]

Query the catalog for data matching the specified criteria.

This method retrieves data from the catalog based on the provided filters. It automatically selects the appropriate query implementation (Rust or PyArrow) based on the data class and filesystem protocol.

*   **Parameters:**
    *   **data\_cls** (_type_) – The data class type to query for.
    *   **identifiers** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – A list of instrument IDs to filter by. If None, all instruments are included.
    *   **start** (_TimestampLike_ _,_ _optional_) – The start timestamp for the query range. If None, no lower bound is applied.
    *   **end** (_TimestampLike_ _,_ _optional_) – The end timestamp for the query range. If None, no upper bound is applied.
    *   **where** (_str_ _,_ _optional_) – An additional SQL WHERE clause to filter the data (used in Rust queries).
    *   **files** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – A specific list of files to query from. If provided, these files are used instead of discovering files through the normal process.
    *   **\*\*kwargs** (_Any_) – Additional keyword arguments passed to the underlying query implementation.
*   **Returns:** A list of data objects matching the query criteria.
*   **Return type:** list\[[Data](/docs/latest/api_reference/core#nautilus_trader.core.Data) | [CustomData](/docs/latest/api_reference/model/data#nautilus_trader.model.data.CustomData)\]

#### backend\_session(data\_cls: type, identifiers: list\[str\] | None = None, start: int | str | float | None = None, end: int | str | float | None = None, where: str | None = None, session: DataBackendSession | None = None, files: list\[str\] | None = None, optimize\_file\_loading: bool = True, \*\*kwargs: Any) → DataBackendSession

Create or update a DataBackendSession for querying data using the Rust backend.

This method is used internally by the query\_rust method to set up the query session. It identifies the relevant parquet files and adds them to the session with appropriate SQL queries.

*   **Parameters:**
    
    *   **data\_cls** (_type_) – The data class type to query for.
    *   **identifiers** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – A list of instrument IDs to filter by. If None, all instruments are included.
    *   **start** (_TimestampLike_ _,_ _optional_) – The start timestamp for the query range. If None, no lower bound is applied.
    *   **end** (_TimestampLike_ _,_ _optional_) – The end timestamp for the query range. If None, no upper bound is applied.
    *   **where** (_str_ _,_ _optional_) – An additional SQL WHERE clause to filter the data.
    *   **session** (_DataBackendSession_ _,_ _optional_) – An existing session to update. If None, a new session is created.
    *   **files** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – A list of known files to use, skipping the file discovery step. This is a performance optimization when the caller already knows which files exist. Note: With optimize\_file\_loading=True, the entire directory containing these files will be read by DataFusion, not just the specified files.
    *   **optimize\_file\_loading** (_bool_ _,_ _default True_) – If True (default), registers entire directories with DataFusion, which is more efficient for managing many files. If False, registers each file individually (needed for operations like consolidation where precise file control is required).
    *   **\*\*kwargs** (_Any_) – Additional keyword arguments.
*   **Returns:** The updated or newly created session.
    
*   **Return type:** DataBackendSession
    
*   **Raises:** **RuntimeError** – If the data class is not supported by the Rust backend.
    

#### filter\_files(data\_cls: type, file\_paths: list\[str\], identifiers: list\[str\] | None = None, start: int | str | float | None = None, end: int | str | float | None = None) → list\[str\]

Filter a list of file paths based on identifiers and time range.

This function filters the provided file paths by:

1.  Matching identifiers (exact match for instruments, prefix match for bars)
2.  Intersecting with the specified time range

*   **Parameters:**
    *   **data\_cls** (_type_) – The data class type to filter for (e.g., Bar, TradeTick).
    *   **file\_paths** (_list_ \*\[\*_str_ _\]_) – List of file paths to filter.
    *   **identifiers** (_list_ \*\[\*_str_ _\]_ _|_ _None_ _,_ _optional_) – List of identifiers to match against file paths. If None, no identifier filtering is applied.
    *   **start** (_TimestampLike_ _|_ _None_ _,_ _optional_) – Start timestamp for filtering. If None, no start time constraint is applied.
    *   **end** (_TimestampLike_ _|_ _None_ _,_ _optional_) – End timestamp for filtering. If None, no end time constraint is applied.
*   **Returns:** Filtered list of file paths that match the criteria.
*   **Return type:** list\[str\]

#### get\_file\_list\_from\_data\_cls(data\_cls: type) → list\[str\]

Retrieve a list of file paths for a given data class.

This function constructs a glob pattern to find all parquet files associated with the specified data class in the catalog’s directory structure.

*   **Parameters:** **data\_cls** (_type_) – The data class type to retrieve file paths for (e.g., Bar, TradeTick).
*   **Returns:** List of file paths matching the data class.
*   **Return type:** list\[str\]

#### query\_first\_timestamp(data\_cls: type, identifier: str | None = None) → Timestamp | None

#### query\_last\_timestamp(data\_cls: type, identifier: str | None = None) → Timestamp | None

#### get\_missing\_intervals\_for\_request(start: int, end: int, data\_cls: type, identifier: str | None = None) → list\[tuple\[int, int\]\]

Find the missing time intervals for a specific data class and instrument ID.

This method identifies the gaps in the data between the specified start and end timestamps. It’s useful for determining what data needs to be fetched or generated to complete a time series.

*   **Parameters:**
    *   **start** (_int_) – The start timestamp (nanoseconds) of the request range.
    *   **end** (_int_) – The end timestamp (nanoseconds) of the request range.
    *   **data\_cls** (_type_) – The data class type to check for.
    *   **identifier** (_str_ _,_ _optional_) – The instrument ID to check for. If None, checks across all instruments.
*   **Returns:** A list of (start, end) timestamp tuples representing the missing intervals. Each tuple represents a continuous range of missing data.
*   **Return type:** list\[tuple\[int, int\]\]

#### get\_intervals(data\_cls: type, identifier: str | None = None) → list\[tuple\[int, int\]\]

Get the time intervals covered by parquet files for a specific data class and instrument ID.

This method retrieves the timestamp ranges of all parquet files for the specified data class and instrument ID. Each parquet file in the catalog follows a naming convention of ‘{start\_timestamp}-{end\_timestamp}.parquet’, which this method parses to determine the available data intervals.

*   **Parameters:**
    *   **data\_cls** (_type_) – The data class type to get intervals for.
    *   **identifier** (_str_ _,_ _optional_) – The instrument ID to get intervals for. If None, gets intervals across all instruments for the specified data class.
*   **Returns:** A list of (start, end) timestamp tuples representing the available data intervals. Each tuple contains the start and end timestamps (in nanoseconds) of a continuous range of data. The intervals are sorted by start time.
*   **Return type:** list\[tuple\[int, int\]\]

#### list\_data\_types() → list\[str\]

List all data types available in the catalog.

*   **Returns:**
    *   _list\[str\]_
    *   _A list of data type names (as directory stems) in the catalog._

#### list\_backtest\_runs() → list\[str\]

List all backtest run IDs available in the catalog.

*   **Returns:**
    *   _list\[str\]_
    *   _A list of backtest run IDs (as directory stems) in the catalog._

#### list\_live\_runs() → list\[str\]

List all live run IDs available in the catalog.

*   **Returns:**
    *   _list\[str\]_
    *   _A list of live run IDs (as directory stems) in the catalog._

#### read\_live\_run(instance\_id: str, \*\*kwargs: Any) → list\[[Data](/docs/latest/api_reference/core#nautilus_trader.core.Data)\] | dict\[str, list\[[Data](/docs/latest/api_reference/core#nautilus_trader.core.Data)\]\]

Read data from a live run.

This method reads all data associated with a specific live run instance from feather files.

*   **Parameters:**
    *   **instance\_id** (_str_) – The ID of the live run instance.
    *   **\*\*kwargs** (_Any_) – Additional keyword arguments passed to the underlying \_read\_feather method.
*   **Returns:** A list of data objects from the live run, sorted by timestamp.
*   **Return type:** list\[[Data](/docs/latest/api_reference/core#nautilus_trader.core.Data)\]

#### read\_backtest(instance\_id: str, \*\*kwargs: Any) → list\[[Data](/docs/latest/api_reference/core#nautilus_trader.core.Data)\] | dict\[str, list\[[Data](/docs/latest/api_reference/core#nautilus_trader.core.Data)\]\]

Read data from a backtest run.

This method reads all data associated with a specific backtest run instance from feather files.

*   **Parameters:**
    *   **instance\_id** (_str_) – The ID of the backtest run instance.
    *   **\*\*kwargs** (_Any_) – Additional keyword arguments passed to the underlying \_read\_feather method.
*   **Returns:** A list of data objects from the backtest run, sorted by timestamp.
*   **Return type:** list\[[Data](/docs/latest/api_reference/core#nautilus_trader.core.Data)\]

#### convert\_stream\_to\_data(instance\_id: str, data\_cls: type, other\_catalog: [ParquetDataCatalog](#nautilus_trader.persistence.catalog.parquet.ParquetDataCatalog) | None = None, subdirectory: str = 'backtest', identifiers: list\[str\] | None = None) → None

Convert stream data from feather files to parquet files.

This method reads data from feather files generated during a backtest or live run and writes it to the catalog in parquet format. It’s useful for converting temporary stream data into a more permanent and queryable format.

*   **Parameters:**
    *   **instance\_id** (_str_) – The ID of the backtest or live run instance.
    *   **data\_cls** (_type_) – The data class type to convert.
    *   **other\_catalog** ([_ParquetDataCatalog_](#nautilus_trader.persistence.catalog.parquet.ParquetDataCatalog) _,_ _optional_) – An alternative catalog to write the data to. If None, writes to this catalog.
    *   **subdirectory** (_str_ _,_ _default "backtest"_) – The subdirectory containing the feather files. Either “backtest” or “live”.
    *   **identifiers** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – Filter to only include data containing these identifiers in their instrument\_ids or bar\_types.

#### bars(bar\_types: list\[str\] | None = None, instrument\_ids: list\[str\] | None = None, \*\*kwargs: Any) → list\[[Bar](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)\]

#### custom\_data(cls: type, instrument\_ids: list\[str\] | None = None, as\_nautilus: bool = False, metadata: dict | None = None, \*\*kwargs: Any) → list\[[CustomData](/docs/latest/api_reference/model/data#nautilus_trader.model.data.CustomData)\]

#### instrument\_closes(instrument\_ids: list\[str\] | None = None, \*\*kwargs: Any) → list\[[InstrumentClose](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentClose)\]

#### instrument\_status(instrument\_ids: list\[str\] | None = None, \*\*kwargs: Any) → list\[[InstrumentStatus](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentStatus)\]

#### instruments(instrument\_type: type | None = None, instrument\_ids: list\[str\] | None = None, \*\*kwargs: Any) → list\[[Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.base.Instrument)\]

#### list\_generic\_data\_types() → list\[str\]

#### order\_book\_deltas(instrument\_ids: list\[str\] | None = None, batched: bool = False, \*\*kwargs: Any) → list\[[OrderBookDelta](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDelta)\] | list\[[OrderBookDeltas](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDeltas)\]

#### order\_book\_depth10(instrument\_ids: list\[str\] | None = None, \*\*kwargs: Any) → list\[[OrderBookDepth10](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDepth10)\]

#### quote\_ticks(instrument\_ids: list\[str\] | None = None, \*\*kwargs: Any) → list\[[QuoteTick](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)\]

#### trade\_ticks(instrument\_ids: list\[str\] | None = None, \*\*kwargs: Any) → list\[[TradeTick](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)\]

## Class: BarDataWrangler

Bases: `object`

BarDataWrangler(BarType bar\_type, Instrument instrument)

Provides a means of building lists of Nautilus Bar objects.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the wrangler.
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the wrangler.

#### bar\_type

#### instrument

#### process(self, data: pd.DataFrame, double default\_volume: float = 1000000.0, int ts\_init\_delta: int = 0)

Process the given bar dataset into Nautilus Bar objects.

Expects columns \[‘open’, ‘high’, ‘low’, ‘close’, ‘volume’\] with ‘timestamp’ index. Note: The ‘volume’ column is optional, if one does not exist then will use the default\_volume.

*   **Parameters:**
    *   **data** (_pd.DataFrame_) – The data to process.
    *   **default\_volume** (_float_) – The default volume for each bar (if not provided).
    *   **ts\_init\_delta** (_int_) – The difference in nanoseconds between the data timestamps and the ts\_init value. Can be used to represent/simulate latency between the data source and the Nautilus system.
*   **Return type:** list\[[Bar](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)\]
*   **Raises:** **ValueError** – If data is empty.

## Class: OrderBookDeltaDataWrangler

Bases: `object`

OrderBookDeltaDataWrangler(Instrument instrument)

Provides a means of building lists of Nautilus OrderBookDelta objects.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the data wrangler.

#### instrument

#### process(self, data: pd.DataFrame, int ts\_init\_delta: int = 0, bool is\_raw=False)

Process the given order book dataset into Nautilus OrderBookDelta objects.

*   **Parameters:**
    *   **data** (_pd.DataFrame_) – The data to process.
    *   **ts\_init\_delta** (_int_) – The difference in nanoseconds between the data timestamps and the ts\_init value. Can be used to represent/simulate latency between the data source and the Nautilus system.
    *   **is\_raw** (_bool_ _,_ _default False_) – If the data is scaled to Nautilus fixed-point values.
*   **Raises:** **ValueError** – If data is empty.

## Class: QuoteTickDataWrangler

Bases: `object`

QuoteTickDataWrangler(Instrument instrument)

Provides a means of building lists of Nautilus QuoteTick objects.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the data wrangler.

#### instrument

#### process(self, data: pd.DataFrame, double default\_volume: float = 1000000.0, int ts\_init\_delta: int = 0)

Process the given tick dataset into Nautilus QuoteTick objects.

Expects columns \[‘bid\_price’, ‘ask\_price’\] with ‘timestamp’ index. Note: The ‘bid\_size’ and ‘ask\_size’ columns are optional, will then use the default\_volume.

*   **Parameters:**
    *   **data** (_pd.DataFrame_) – The tick data to process.
    *   **default\_volume** (_float_) – The default volume for each tick (if not provided).
    *   **ts\_init\_delta** (_int_) – The difference in nanoseconds between the data timestamps and the ts\_init value. Can be used to represent/simulate latency between the data source and the Nautilus system. Cannot be negative.
*   **Return type:** list\[[QuoteTick](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)\]

#### process\_bar\_data(self, bid\_data: pd.DataFrame, ask\_data: pd.DataFrame, double default\_volume: float = 1000000.0, int ts\_init\_delta: int = 0, int offset\_interval\_ms: int = 100, bool timestamp\_is\_close: bool = True, int random\_seed: int | None = None, bool is\_raw: bool = False, bool sort\_data: bool = True)

Process the given bar datasets into Nautilus QuoteTick objects.

Expects columns \[‘open’, ‘high’, ‘low’, ‘close’, ‘volume’\] with ‘timestamp’ index. Note: The ‘volume’ column is optional, will then use the default\_volume.

*   **Parameters:**
    *   **bid\_data** (_pd.DataFrame_) – The bid bar data.
    *   **ask\_data** (_pd.DataFrame_) – The ask bar data.
    *   **default\_volume** (_float_) – The volume per tick if not available from the data.
    *   **ts\_init\_delta** (_int_) – The difference in nanoseconds between the data timestamps and the ts\_init value. Can be used to represent/simulate latency between the data source and the Nautilus system.
    *   **offset\_interval\_ms** (_int_ _,_ _default 100_) – The number of milliseconds to offset each tick for the bar timestamps. If timestamp\_is\_close then will use negative offsets, otherwise will use positive offsets (see also timestamp\_is\_close).
    *   **random\_seed** (_int_ _,_ _optional_) – The random seed for shuffling order of high and low ticks from bar data. If random\_seed is `None` then won’t shuffle.
    *   **is\_raw** (_bool_ _,_ _default False_) – If the data is scaled to Nautilus fixed-point values.
    *   **timestamp\_is\_close** (_bool_ _,_ _default True_) – If bar timestamps are at the close. If True, then open, high, low timestamps are offset before the close timestamp. If False, then high, low, close timestamps are offset after the open timestamp.
    *   **sort\_data** (_bool_ _,_ _default True_) – If the data should be sorted by timestamp.

## Class: TradeTickDataWrangler

Bases: `object`

TradeTickDataWrangler(Instrument instrument)

Provides a means of building lists of Nautilus TradeTick objects.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the data wrangler.

#### instrument

#### process(self, data: pd.DataFrame, int ts\_init\_delta: int = 0, bool is\_raw=False)

Process the given trade tick dataset into Nautilus TradeTick objects.

*   **Parameters:**
    *   **data** (_pd.DataFrame_) – The data to process.
    *   **ts\_init\_delta** (_int_) – The difference in nanoseconds between the data timestamps and the ts\_init value. Can be used to represent/simulate latency between the data source and the Nautilus system.
    *   **is\_raw** (_bool_ _,_ _default False_) – If the data is scaled to Nautilus fixed-point values.
*   **Return type:** list\[[TradeTick](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)\]
*   **Raises:** **ValueError** – If data is empty.

#### process\_bar\_data(self, data: pd.DataFrame, int ts\_init\_delta: int = 0, int offset\_interval\_ms: int = 100, bool timestamp\_is\_close: bool = True, int random\_seed: int | None = None, bool is\_raw: bool = False, bool sort\_data: bool = True)

Process the given bar datasets into Nautilus TradeTick objects.

Expects columns \[‘open’, ‘high’, ‘low’, ‘close’, ‘volume’\] with ‘timestamp’ index. Note: The ‘volume’ column is optional, will then use the default\_volume.

*   **Parameters:**
    *   **data** (_pd.DataFrame_) – The trade bar data.
    *   **ts\_init\_delta** (_int_) – The difference in nanoseconds between the data timestamps and the ts\_init value. Can be used to represent/simulate latency between the data source and the Nautilus system.
    *   **offset\_interval\_ms** (_int_ _,_ _default 100_) – The number of milliseconds to offset each tick for the bar timestamps. If timestamp\_is\_close then will use negative offsets, otherwise will use positive offsets (see also timestamp\_is\_close).
    *   **random\_seed** (_int_ _,_ _optional_) – The random seed for shuffling order of high and low ticks from bar data. If random\_seed is `None` then won’t shuffle.
    *   **is\_raw** (_bool_ _,_ _default False_) – If the data is scaled to Nautilus fixed-point.
    *   **timestamp\_is\_close** (_bool_ _,_ _default True_) – If bar timestamps are at the close. If True, then open, high, low timestamps are offset before the close timestamp. If False, then high, low, close timestamps are offset after the open timestamp.
    *   **sort\_data** (_bool_ _,_ _default True_) – If the data should be sorted by timestamp.
*   **Return type:** list\[[TradeTick](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)\]
*   **Raises:** **ValueError** – If data is empty.

#### processed\_data

### align\_bid\_ask\_bar\_data(bid\_data: pd.DataFrame, ask\_data: pd.DataFrame)

Merge bid and ask data into a single DataFrame with prefixed column names.

*   **Parameters:**
    *   **bid\_data** (_pd.DataFrame_) – The DataFrame containing bid data.
        
    *   **ask\_data** (_pd.DataFrame_) – The DataFrame containing ask data.
        
    *   **Returns**
        
    *   **pd.DataFrame** – A merged DataFrame with columns prefixed by ‘
        
        ```
        bid_
        ```
        
        ’ for bid data and ‘
        
        ```
        ask_
        ```
        
        ’ for ask data, joined on their indexes.
        

### calculate\_bar\_price\_offsets(num\_records, bool timestamp\_is\_close: bool, int offset\_interval\_ms: int, random\_seed=None)

Calculate and potentially randomize the time offsets for bar prices based on the closeness of the timestamp.

*   **Parameters:**
    *   **num\_records** (_int_) – The number of records for which offsets are to be generated.
    *   **timestamp\_is\_close** (_bool_) – A flag indicating whether the timestamp is close to the trading time.
    *   **offset\_interval\_ms** (_int_) – The offset interval in milliseconds to be applied.
    *   **random\_seed** (_Optional_ \*\[\*_int_ _\]_) – The seed for random number generation to ensure reproducibility.
*   **Returns:** **dict** – high and low offsets are randomized.
*   **Return type:** A dictionary with arrays of offsets for open, high, low, and close prices. If random\_seed is provided,

### calculate\_volume\_quarter(volume: np.ndarray, int precision: int, double size\_increment: float)

Convert raw volume data to quarter precision.

*   **Parameters:**
    *   **volume** (_np.ndarray_) – An array of volume data to be processed.
    *   **precision** (_int_) – The decimal precision to which the volume data is rounded.
*   **Returns:** The volume data adjusted to quarter precision.
*   **Return type:** np.ndarray

### prepare\_event\_and\_init\_timestamps(index: pd.DatetimeIndex, int ts\_init\_delta: int)

### preprocess\_bar\_data(data: pd.DataFrame, bool is\_raw: bool)

Preprocess financial bar data to a standardized format.

Ensures the DataFrame index is labeled as “timestamp”, converts the index to UTC, removes time zone awareness, drops rows with NaN values in critical columns, and optionally scales the data.

*   **Parameters:**
    *   **data** (_pd.DataFrame_) – The input DataFrame containing financial bar data.
    *   **is\_raw** (_bool_) – A flag to determine whether the data should be scaled. If True, scales the data back by FIXED\_SCALAR.
*   **Returns:** **pd.DataFrame**
*   **Return type:** The preprocessed DataFrame with a cleaned and standardized structure.

## Class: RotationMode

Bases: `Enum`

#### SIZE _\= 0_

#### INTERVAL _\= 1_

#### SCHEDULED\_DATES _\= 2_

#### NO\_ROTATION _\= 3_

## Class: StreamingFeatherWriter

Bases: `object`

Provides a stream writer of Nautilus objects into feather files with rotation capabilities.

*   **Parameters:**
    *   **path** (_str_) – The path to persist the stream to. Must be a directory.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for the query info.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock to use for time-related operations.
    *   **fs\_protocol** (_str_ _,_ _default 'file'_) – The fsspec file system protocol.
    *   **flush\_interval\_ms** (_int_ _,_ _optional_) – The flush interval (milliseconds) for writing chunks.
    *   **replace** (_bool_ _,_ _default False_) – If existing files at the given path should be replaced.
    *   **include\_types** (_list_ \*\[\*_type_ _\]_ _,_ _optional_) – A list of Arrow serializable types to write. If this is specified then **only** the included types will be written.
    *   **rotation\_mode** (RotationMode, default RotationMode.NO\_ROTATION) – The mode for file rotation.
    *   **max\_file\_size** (_int_ _,_ _default 1GB_) – The maximum file size in bytes before rotation (for SIZE mode).
    *   **rotation\_interval** (_pd.Timedelta_ _,_ _default 1 day_) – The time interval for file rotation (for INTERVAL mode and SCHEDULED\_DATES mode).
    *   **rotation\_time** (_datetime.time_ _,_ _default 00:00_) – The time of day for file rotation (for SCHEDULED\_DATES mode).
    *   **rotation\_timezone** (_str_ _,_ _default 'UTC'_) – The timezone for rotation calculations(for SCHEDULED\_DATES mode).

#### write(obj: object) → None

Write the object to the stream.

*   **Parameters:** **obj** (_object_) – The object to write.
*   **Raises:** **ValueError** – If obj is `None`.

#### check\_flush() → None

Flush all stream writers if current time greater than the next flush interval.

#### flush() → None

Flush all stream writers.

#### close() → None

Flush and close all stream writers.

#### get\_current\_file\_info() → dict\[str | tuple\[str, str\], dict\[str, Any\]\]

Get information about the current files being written.

*   **Returns:** A dictionary containing file information for each table.
*   **Return type:** dict\[str | tuple\[str, str\], dict\[str, Any\]\]

#### get\_next\_rotation\_time(table\_name: str | tuple\[str, str\]) → Timestamp | None

Get the expected time for the next file rotation.

*   **Parameters:** **table\_name** (_str_ _|_ _tuple_ \*\[\*_str_ _,_ _str_ _\]_) – The specific table name to get the next rotation time for.
*   **Returns:** The next rotation time for the specified table, or None if not set.
*   **Return type:** pd.Timestamp | None

### _property_ is\_closed _: bool_

Return whether all file streams are closed.

*   **Returns:** True if all streams are closed, False otherwise.
*   **Return type:** bool

---

