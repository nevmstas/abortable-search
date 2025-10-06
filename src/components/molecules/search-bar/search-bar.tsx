import { useRef } from "react";
import styles from "./SearchBar.module.css";
import { Input, Button, Spinner } from "@/components/atoms";

type Props = {
  value: string;
  loading?: boolean;
  onChange: (v: string) => void;
  onClear: () => void;
};

const SearchBar = ({ value, onChange, loading, onClear }: Props) => {
  const ref = useRef<HTMLInputElement>(null);

  return (
    <div className={styles.bar}>
      <Input
        ref={ref}
        placeholder="Search documents..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        leftIcon={<span>⚡</span>}
        rightSlot={
          <div className={styles.actions}>
            {loading ? <Spinner /> : null}
            {value ? (
              <Button onClick={onClear}>
                Clear
              </Button>
            ) : null}
          </div>
        }
        aria-label="Search"
      />
    </div>
  );
};

export default SearchBar;
