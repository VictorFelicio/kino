import Flex from '@/components/template/Flex';
import Grid from '@/components/template/Grid';

export default function Home() {
    return (
        <Grid
            numCols={4}
            column
            numRows={5}
        >
            <p className="w-20 h-20 bg-red-500">1</p>
            <p className="w-20 h-20 bg-green-500">2</p>
            <p className="w-20 h-20 bg-yellow-500">3</p>
            <p className="w-20 h-20 bg-yellow-500">3</p>
            <p className="w-20 h-20 bg-yellow-500">3</p>
            <p className="w-20 h-20 bg-yellow-500">3</p>
            <p className="w-20 h-20 bg-yellow-500">3</p>
            <p className="w-20 h-20 bg-yellow-500">3</p>
        </Grid>
    );
}
